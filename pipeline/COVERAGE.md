# Coverage report

As of 2026-12-26 (the newest check date in the data). Regenerate with `python3 scripts/mine.py report`; do not edit by hand.

296 hand-checked listings, 602 federally recognized Nation offices, 48 state-recognized Nations, 1143 clinics and 33 tribal colleges. Listing evidence: 156 from a government page, 123 from the organization's own site, 17 from another site (some are foreign government sites the check cannot tell apart; re-read these first).

## Datasets

| Layer | Retrieved | Due | Refresh |
| --- | --- | --- | --- |
| Nation offices (BIA) | 2026-12-21 | 2027-03-21 | `python3 scripts/import_bia.py` |
| Clinics (IHS) | 2026-12-21 | 2027-03-21 | `python3 scripts/import_clinics.py` |
| Tribal colleges (BIA) | 2026-12-21 | 2027-03-21 | `python3 scripts/import_colleges.py` |
| Tribal lands (Census) | 2026-12-21 | 2027-03-21 | `npm run lands && python3 scripts/import_lands.py` |
| Canada communities (ISC) | 2026-12-21 | 2027-03-21 | `python3 scripts/import_canada.py` |

## States, thinnest first

Work down this table. "Local" is hand-checked listings on the state page; "Offices" adds Nation offices, state-recognized Nations and clinics from the datasets. "State office" is whether the state's Indian affairs office and recognition list have been read (pipeline/state-offices.json).

| State | Local | Offices | State office | Needs with no local listing |
| --- | --- | --- | --- | --- |
| Arkansas | 1 | 0 | todo | safety, health, recovery, family, housing, money, legal, nation, elders, veterans, community |
| Kentucky | 1 | 0 | published | safety, health, recovery, family, school, housing, money, work, legal, nation, elders, veterans |
| West Virginia | 1 | 0 | todo | safety, health, recovery, family, housing, money, work, legal, nation, elders, veterans |
| District of Columbia | 2 | 0 | todo | safety, health, recovery, housing, money, work, elders, veterans |
| Georgia | 2 | 0 | published | safety, health, recovery, family, housing, money, work, legal, elders, veterans |
| New Jersey | 2 | 0 | published | safety, health, recovery, school, housing, money, work, legal, elders, veterans |
| Pennsylvania | 2 | 0 | todo | safety, health, recovery, housing, legal, nation, veterans |
| Tennessee | 2 | 0 | todo | safety, health, recovery, housing, money, legal, nation, elders, veterans |
| Maryland | 2 | 1 | published | safety, recovery, family, school, housing, money, work, legal, elders, veterans |
| Delaware | 2 | 2 | published | safety, health, recovery, family, housing, money, work, legal, elders, veterans |
| Vermont | 2 | 4 | published | safety, health, recovery, housing, work, legal, nation, elders, veterans |
| Florida | 2 | 7 | todo | safety, health, recovery, family, school, housing, money, legal, nation, elders, veterans |
| Kansas | 2 | 13 | todo | safety, recovery, family, school, housing, money, legal, nation, elders, veterans, community |
| Virginia | 2 | 18 | published | safety, health, recovery, family, school, housing, money, legal, elders, veterans, community |
| Oklahoma | 2 | 124 | todo | safety, recovery, family, school, housing, money, work, legal, nation, elders, veterans, community |
| Hawaii | 3 | 0 | todo | safety, work, legal, elders, veterans, community |
| New Hampshire | 3 | 0 | published | safety, health, recovery, family, housing, work, legal, nation, elders, veterans |
| Missouri | 3 | 1 | todo | safety, health, family, housing, money, legal, nation, elders, veterans, community |
| Illinois | 3 | 2 | todo | safety, recovery, family, housing, money, work, legal, nation, veterans |
| Colorado | 3 | 6 | published | safety, recovery, family, school, housing, money, legal, elders, veterans |
| Connecticut | 3 | 6 | published | safety, health, recovery, housing, money, work, legal, nation, elders, veterans |
| Texas | 3 | 8 | todo | safety, recovery, family, school, housing, money, legal, nation, elders, veterans, community |
| Nebraska | 3 | 14 | published | safety, family, school, housing, money, legal, elders, veterans |
| North Dakota | 3 | 17 | published | safety, health, recovery, school, money, community |
| Louisiana | 3 | 21 | published | safety, health, housing, money, legal, elders, veterans, community |
| Utah | 3 | 32 | published | safety, recovery, family, school, housing, money, legal, elders, veterans |
| Oregon | 3 | 37 | published | safety, family, school, housing, money, legal, elders, veterans |
| Wisconsin | 3 | 38 | todo | safety, school, money, work, nation, elders, veterans, community |
| Indiana | 4 | 0 | published | safety, health, recovery, family, housing, money, legal, elders, veterans |
| Rhode Island | 4 | 3 | todo | health, recovery, money, legal, nation, elders, veterans |
| Massachusetts | 4 | 5 | published | safety, housing, money, legal, elders, veterans |
| Wyoming | 4 | 11 | todo | health, recovery, money, legal, nation, veterans, community |
| Maine | 4 | 12 | published | school, legal |
| North Carolina | 4 | 24 | published | health, recovery, legal, elders |
| South Dakota | 4 | 39 | published | safety, recovery, money, community |
| Nevada | 4 | 50 | published | safety, recovery, school, housing, money, legal, veterans |
| Minnesota | 4 | 51 | queued | safety, money, nation, veterans |
| Iowa | 5 | 2 | todo | safety, work, legal, nation, veterans, community |
| Alabama | 5 | 11 | published | safety, health, recovery, housing, money, legal, veterans |
| South Carolina | 5 | 12 | published | safety, health, school, legal, veterans |
| New York | 5 | 18 | todo | recovery, school, housing, nation, veterans, community |
| Montana | 5 | 48 | todo | safety, recovery, family, school, housing, money, work, legal, nation, elders, veterans, community |
| New Mexico | 5 | 69 | published | safety, recovery, school, housing, legal, elders, veterans, community |
| Washington | 5 | 97 | published | recovery, money |
| Arizona | 5 | 122 | todo | safety, family, school, work, nation, elders, veterans, community |
| Alaska | 5 | 558 | todo | housing, nation, elders, veterans, community |
| Idaho | 6 | 13 | todo | safety, health, recovery, family, legal, nation, veterans |
| Ohio | 8 | 0 | todo | safety, health, housing, money, legal, nation, elders, veterans |
| Mississippi | 9 | 10 | todo | health, recovery, nation, community |
| California | 10 | 250 | todo | safety, family, school, housing, money, work, elders, community |
| Michigan | 12 | 37 | todo | housing, money, elders, veterans |

## Listings due for a fresh read (180 days)

None.

## Queue: found but not published

- **LA: Grand Caillou/Dulac Band of Biloxi Chitimacha Choctaw, Jean Charles Choctaw Nation, Natchitoches Tribe of Louisiana: websites** (tried 2026-11-23). The state's links to these tribes' sites are broken relative links. Next: Confirm each tribe's own site, then add url in data/state-nations.json.
- **GA: Georgia state-recognized tribes** (tried 2026-11-23). The page does not clearly say which groups the General Assembly recognized. Next: Find the General Assembly resolutions or the council's own recognized list.
- **NJ: New Jersey state-recognized tribes** (tried 2026-11-23). The commission page names tribes as seats, not as recognized. Next: Find the state's own recognition statement (Attorney General settlement releases, 2018-2019) and publish as the state names them.
- **SC: South Carolina Indian groups and special interest organizations** (tried 2026-11-23). The state lists these separately from tribes; each needs its own page read for what it offers. Next: Read each group's own site and add community listings to data/resources/sc.json where they offer help.
- **US: Federal rosters not reachable from the build machine** (tried 2026-11-23). The cloud build machine has no direct internet; rosters were not pulled in this run. Next: Read each roster page (browser or a machine with internet), one state at a time, thinnest states first per pipeline/COVERAGE.md.
- **CT: Connecticut General Statutes chapter 824 (tribes the statute names)** (tried 2026-11-23). The legislature's site did not answer. The state list published comes from DEEP Tribal Affairs instead. Next: Read chapter 824 and confirm the names match the DEEP page.
- **IA: Iowa HHS Office of Native American Affairs** (tried 2026-12-13). The state page names the office but gives no description, address, phone or email; no other official Iowa listing found. The U.S. Department of Labor's 2023 grantee list has no Iowa grantee. Next: Find the office's own contact page on hhs.iowa.gov, or an urban Indian center with its own site, before adding Iowa's first listing.
- **VT: Vermont Commission on Native American Affairs (listing)** (tried 2026-12-26). The commission's own home page (read 2026-12-26) says four Vermont tribes are state-recognized but gives no address, phone, email or contact form; its Abenaki page names the four bands without contacts. Next: Find a general contact for the commission on vcnaa.vermont.gov, then add data/resources/vt.json.
- **US: Older Americans Act Title VI (Native elder) programs by state** (tried 2026-12-26). ACL's director list names staff. Round 13 added elder programs from tribes' own pages instead (Mississippi Choctaw, Poarch Creek, Catawba, Seneca Nation, Saint Regis Mohawk); most states still have no elder listing. Next: Keep adding elder programs from each tribe's own department page, thinnest states first; use the ACL list only to find which tribes have a Title VI program.
- **NJ: Nanticoke Lenni-Lenape Tribal Nation: street address** (tried 2026-12-26). The Nation's own home page (read 2026-12-26) gives the phone (856) 455-6910 but no street address or hours; a Rutgers library directory gives 75 Westcott Station Road, Bridgeton, NJ 08302 with a different phone, (609) 693-1900. Next: Confirm the headquarters address on nlltribalnation.org, then add address and a map pin to nj-nanticoke-lenni-lenape.
- **KY: Kentucky American Indian Resource and Community Center** (tried 2026-12-21). Found only on a fundraising platform and in Secretary of State filings; no site of its own with services, address or phone. Next: Find the organization's own site or a state page describing it before listing.
- **AR: University of Arkansas Native American Student Services** (tried 2026-12-21). Only a 2023 news article about the new director position; no office page with location, phone or services. Next: Find the office's own page on uark.edu, then add data/resources/ar.json.
- **MS: Choctaw Housing Authority page** (tried 2026-12-26). The Tribe's January 2026 directory lists the Choctaw Housing Authority at 601-656-6617 (fax 601-656-5246) but prints no street address; HUD's list gives (601) 656-5251 and a P.O. box. Next: Find a street address for the Housing Authority on choctaw.org, then add a pin to ms-choctaw-housing.
- **ID: Idaho Council on Indian Affairs** (tried 2026-12-21). A legislative council of lawmakers and tribal chairs; its pages are meeting minutes and agendas with no public office or contact. Next: None unless the council publishes a public contact; Idaho's state page already lists the five Nations' offices.
- **DC: Washington, D.C.: local Native community organization** (tried 2026-12-21). IHS lists no urban Indian organization in D.C. (Native American LifeLines serves only Baltimore and Boston); no D.C. government Indian affairs office found. Next: Look for a D.C. Native community group with its own site and a public contact.
- **WV: West Virginia: Native community organization** (tried 2026-12-21). West Virginia has no federally or state-recognized tribe, no IHS site and no WIOA Section 166 grantee; WVU's partner list names only university units. Next: Look for a West Virginia Native community group with its own site and a public contact.
- **MN: Minnesota Indian Affairs Council** (tried 2026-12-26). mn.gov answered with a bot check (ShieldSquare) instead of the page, so the council's offices and contacts were not read. Next: Read the council's contact page from a browser that passes the check, then add a listing and mark MN published in state-offices.json.
- **OK: Oklahoma Indian Legal Services** (tried 2026-12-26). The site's robots rules turned the fetch away, so nothing was read. Next: Read the site from a browser, then add a legal listing to data/resources/ok.json.
- **MD: Baltimore American Indian Center** (tried 2026-12-26). The site's robots rules turned the fetch away, so nothing was read. Next: Read the center's own site from a browser, then add a community listing to data/resources/md.json.
- **ND: University of North Dakota American Indian Student Services** (tried 2026-12-26). The page returned an error (likely moved). Next: Find the office's current page on und.edu, then add a school listing.
- **ME: University of Maine Wabanaki Center** (tried 2026-12-26). The page returned an error. Next: Find the center's current page on umaine.edu, then add a school listing.
- **ME: Pine Tree Legal Assistance Indigenous Peoples Unit** (tried 2026-12-26). The home page names the unit (tribal court, cross-border rights, Wabanaki Legal News) but gives no intake contact; the unit page was not read before the fetch limit was reached. Next: Read the unit page and ptla.org/contact-us, then add a legal listing to data/resources/me.json.
- **NC: Legal Aid of North Carolina Native American Project** (tried 2026-12-26). The home page does not mention the project; the projects page was not read before the fetch limit was reached. Next: Read the projects page, then add a legal listing to data/resources/nc.json.
- **FL: Seminole Tribe of Florida services** (tried 2026-12-26). The services page returned only its title (content is loaded by script). Next: Read each department page (housing, elder services, family services) from a browser, then add listings to data/resources/fl.json.
