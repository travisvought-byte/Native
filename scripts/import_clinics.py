#!/usr/bin/env python3
"""Build data/clinics.json: Indian Health Service, tribal, urban Indian and partner health facilities by state.

Source: the Indian Health Service's own facility layer, the one behind its Find Health Care map
(https://www.ihs.gov/findhealthcaremap/). This script only reads it. Every field the layer gives about a place is
kept (street address, ZIP, county, IHS area and service unit, the full list of services, how it is governed,
accreditation, beds and the IHS facility number), except staff names, staff emails and fax numbers.
Administrative offices that do not see patients are left out.
Run by hand to refresh: python3 scripts/import_clinics.py [saved-query.json]
"""
import json, sys, urllib.request
from datetime import date
from pathlib import Path

LAYER = 'https://services2.arcgis.com/VFLAJVozK0rtzQmT/arcgis/rest/services/ITU_Health_Facilities_View/FeatureServer/0'
QUERY = LAYER + '/query?where=1%3D1&outFields=*&returnGeometry=true&outSR=4326&f=json'
PAGE = 'https://www.ihs.gov/findhealthcaremap/'
ROOT = Path(__file__).resolve().parent.parent
RUN = {'I': 'ihs', 'T': 'tribal', 'U': 'urban', 'N': 'partner'}
SKIP = {'Tribal Health Administration'}


def kind(x):
    t = (x.get('SERVICE_TYPE') or '').lower()
    f = (x.get('FHC_Facility_Type') or '').lower()
    if 'hospital' in t or 'acute' in t or f == 'hospital':
        return 'hospital'
    if 'substance' in t or 'behavioral' in t or 'youth regional' in t or f == 'behavioral health':
        return 'behavioral'
    if 'dental' in t or f == 'dental clinic':
        return 'dental'
    if 'assisted living' in t or 'long term' in t:
        return 'elder'
    return 'clinic'


def clean(s):
    s = ' '.join(str(s).split()) if s not in (None, '') else None
    return None if s in ('<Null>', 'Null', 'N/A') else s


def yes(v):
    return str(v).strip().lower() in ('1', 'y', 'yes', 'true')


# Further yes/no fields in the layer, kept under the words the layer's own field names and descriptions use.
MORE_FLAGS = (('Sexual assault forensic exams', 'Forensic_Flag'), ('Labor and delivery', 'Labor_Delivery'),
              ('Substance use disorder treatment', 'SUD'), ('Emergency medical services', 'EMS_FLAG'))
# Program flags about how the building was funded or which IHS program it belongs to, kept as data, not shown.
PROGRAM_FLAGS = (('ad', 'AD_FLAG'), ('joint_venture', 'JOINT_VENTURE_FLAG'), ('small_ambulatory', 'Small_Ambulatory'),
                 ('paced', 'PACED'))


def trauma(v):
    v = clean(v)
    if not v or v in ('0', 'No Designation'):
        return None
    return v.replace('Level lV', 'Level IV').replace('Level 1', 'Level I')


def services(s):
    s = clean(s)
    if not s:
        return None
    out = []
    for part in s.split(','):
        part = part.strip().rstrip('.')
        if part and part.lower() not in (o.lower() for o in out):
            out.append(part)
    return out


def main():
    raw = json.loads(Path(sys.argv[1]).read_text()) if len(sys.argv) > 1 else \
        json.loads(urllib.request.urlopen(QUERY, timeout=120).read())
    rows = [dict(f['attributes'], _geo=f.get('geometry') or {}) for f in raw['features']]
    out = {}
    for x in rows:
        if x.get('STATUS') != 'Active' or x.get('SERVICE_TYPE') in SKIP or not x.get('STATE'):
            continue
        flags = [k for k, v in (('Emergency room', x.get('ER_FLAG')), ('Urgent care', x.get('URG_FLAG')),
                                ('Dental', x.get('DENTAL_FLAG')), ('Behavioral health', x.get('BH_FLAG')),
                                ('Pharmacy', x.get('PHARM_FLAG')), ("Women's health", x.get('WOMEN_FLAG'))) if yes(v)]
        flags += [k for k, f in MORE_FLAGS if yes(x.get(f))]
        beds = x.get('BEDS')
        zip_ = clean(x.get('ZIP'))
        rec = {'name': clean(x['FACILITY_NAME']), 'alias': clean(x.get('FACILITY_ALIAS')), 'ihs_id': clean(x.get('ASUFAC')),
               'street': clean(x.get('PHYSICAL_STREET')), 'city': clean(x.get('CITY')),
               'zip': zip_.zfill(5) if zip_ and zip_.isdigit() and len(zip_) < 5 else zip_,
               'county': clean(x.get('COUNTY')), 'phone': clean(x.get('PHONE')), 'hours': clean(x.get('HOURS')),
               'type': clean(x.get('SERVICE_TYPE')), 'facility_type': clean(x.get('FHC_Facility_Type')),
               'kind': kind(x), 'run': RUN.get(x.get('ITU_CODE'), 'partner'), 'by': clean(x.get('TRIBAL_ENTITY')),
               'governance': clean(x.get('LOCATION_TYPE')), 'operated_by': clean(x.get('OPERATED_BY')),
               'owned_by': clean(x.get('OWNED_BY')), 'org_type': clean(x.get('ORG_TYPE')),
               'provider_type': clean(x.get('PROVIDER_TYPE')), 'ihs_area': clean(x.get('IHS_AREA')),
               'service_unit': clean(x.get('SERVICE_UNIT')), 'offers': flags, 'services': services(x.get('SERVICES')),
               'trauma_care': trauma(x.get('TRAUMA_CARE')), 'beds': int(beds) if isinstance(beds, (int, float)) and beds > 0 else None,
               'accreditation': clean(x.get('ACCREDITATION')), 'programs': [k for k, f in PROGRAM_FLAGS if yes(x.get(f))],
               'comments': clean(x.get('COMMENTS')), 'photo': clean(x.get('PHOTO')), 'url': clean(x.get('WEBSITE_URL'))}
        if (rec.get('accreditation') or '').lower() == 'none':
            rec['accreditation'] = None
        if '@' in (rec.get('comments') or ''):  # a comment with an email address may name staff
            rec['comments'] = None
        g = x['_geo']
        if g.get('y') and g.get('x'):
            rec['lat'], rec['lon'] = round(g['y'], 4), round(g['x'], 4)
        out.setdefault(x['STATE'], []).append({k: v for k, v in rec.items() if v})
    for v in out.values():
        v.sort(key=lambda r: ((r.get('city') or '').lower(), r['name'].lower()))
    data = {'source': LAYER, 'source_page': PAGE, 'publisher': 'Indian Health Service',
            'retrieved': date.today().isoformat(), 'states': dict(sorted(out.items()))}
    (ROOT / 'data/clinics.json').write_text(json.dumps(data, ensure_ascii=False, indent=0) + '\n', encoding='utf-8')
    print(sum(len(v) for v in out.values()), 'facilities in', len(out), 'states')


if __name__ == '__main__':
    main()
