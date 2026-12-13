# Coverage report

As of 2026-12-13 (the newest check date in the data). Regenerate with `python3 scripts/mine.py report`; do not edit by hand.

217 hand-checked listings, 602 federally recognized Nation offices, 48 state-recognized Nations, 1144 clinics and 33 tribal colleges. Listing evidence: 137 from a government page, 64 from the organization's own site, 16 from another site (some are foreign government sites the check cannot tell apart; re-read these first).

## Datasets

| Layer | Retrieved | Due | Refresh |
| --- | --- | --- | --- |
| Nation offices (BIA) | 2026-12-07 | 2027-03-07 | `python3 scripts/import_bia.py` |
| Clinics (IHS) | 2026-12-07 | 2027-03-07 | `python3 scripts/import_clinics.py` |
| Tribal colleges (BIA) | 2026-12-07 | 2027-03-07 | `python3 scripts/import_colleges.py` |
| Tribal lands (Census) | 2026-12-07 | 2027-03-07 | `npm run lands && python3 scripts/import_lands.py` |
| Canada communities (ISC) | 2026-12-07 | 2027-03-07 | `python3 scripts/import_canada.py` |

## States, thinnest first

Work down this table. "Local" is hand-checked listings on the state page; "Offices" adds Nation offices, state-recognized Nations and clinics from the datasets. "State office" is whether the state's Indian affairs office and recognition list have been read (pipeline/state-offices.json).

| State | Local | Offices | State office | Needs with no local listing |
| --- | --- | --- | --- | --- |
| District of Columbia | 0 | 0 | todo | all |
| West Virginia | 0 | 0 | todo | all |
| Delaware | 0 | 2 | published | all |
| Iowa | 0 | 2 | todo | all |
| Vermont | 0 | 4 | published | all |
| Connecticut | 0 | 6 | published | all |
| Idaho | 0 | 13 | todo | all |
| Arkansas | 1 | 0 | todo | safety, health, recovery, family, housing, money, legal, nation, elders, veterans, community |
| Georgia | 1 | 0 | published | safety, health, recovery, family, school, housing, money, work, legal, elders, veterans |
| Kentucky | 1 | 0 | published | safety, health, recovery, family, school, housing, money, work, legal, nation, elders, veterans |
| New Hampshire | 1 | 0 | published | safety, health, recovery, family, school, housing, money, work, legal, nation, elders, veterans |
| New Jersey | 1 | 0 | published | safety, health, recovery, family, school, housing, money, work, legal, elders, veterans |
| Pennsylvania | 1 | 0 | todo | safety, health, recovery, housing, legal, nation, veterans, community |
| Tennessee | 1 | 0 | todo | safety, health, recovery, housing, money, legal, nation, elders, veterans |
| Rhode Island | 1 | 3 | todo | safety, health, recovery, family, school, housing, money, legal, nation, elders, veterans, community |
| Mississippi | 1 | 10 | todo | safety, health, recovery, family, school, housing, money, legal, nation, elders, veterans, community |
| Wyoming | 1 | 11 | todo | health, recovery, school, housing, money, work, legal, nation, veterans, community |
| Indiana | 2 | 0 | published | safety, health, recovery, family, school, housing, money, legal, elders, veterans |
| Maryland | 2 | 1 | published | safety, recovery, family, school, housing, money, work, legal, elders, veterans |
| Missouri | 2 | 1 | todo | safety, health, family, school, housing, money, legal, nation, elders, veterans, community |
| Illinois | 2 | 2 | todo | safety, recovery, family, housing, money, work, legal, nation, veterans |
| Massachusetts | 2 | 5 | published | safety, recovery, family, housing, money, work, legal, elders, veterans, community |
| Florida | 2 | 7 | todo | safety, health, recovery, family, school, housing, money, legal, nation, elders, veterans |
| Alabama | 2 | 11 | published | safety, health, recovery, family, housing, money, legal, elders, veterans |
| Maine | 2 | 12 | todo | safety, recovery, family, school, housing, money, legal, nation, elders, veterans, community |
| South Carolina | 2 | 12 | published | safety, health, recovery, family, school, housing, money, legal, elders, veterans |
| Kansas | 2 | 13 | todo | safety, recovery, family, school, housing, money, legal, nation, elders, veterans, community |
| North Dakota | 2 | 17 | published | safety, health, recovery, family, school, housing, money, legal, elders, veterans, community |
| New York | 2 | 18 | todo | safety, recovery, school, housing, money, legal, nation, elders, veterans, community |
| Virginia | 2 | 18 | published | safety, health, recovery, family, school, housing, money, legal, elders, veterans, community |
| Louisiana | 2 | 21 | published | safety, health, recovery, housing, money, legal, elders, veterans, community |
| Wisconsin | 2 | 38 | todo | safety, family, school, housing, money, work, legal, nation, elders, veterans, community |
| Minnesota | 2 | 51 | todo | safety, family, school, housing, money, work, legal, nation, elders, veterans, community |
| Washington | 2 | 97 | todo | safety, recovery, family, school, housing, money, work, legal, nation, elders, veterans, community |
| Oklahoma | 2 | 124 | todo | safety, recovery, family, school, housing, money, work, legal, nation, elders, veterans, community |
| Hawaii | 3 | 0 | todo | safety, work, legal, elders, veterans, community |
| Colorado | 3 | 6 | published | safety, recovery, family, school, housing, money, legal, elders, veterans |
| Texas | 3 | 8 | todo | safety, recovery, family, school, housing, money, legal, nation, elders, veterans, community |
| Nebraska | 3 | 14 | published | safety, family, school, housing, money, legal, elders, veterans |
| Utah | 3 | 32 | published | safety, recovery, family, school, housing, money, legal, elders, veterans |
| Oregon | 3 | 37 | published | safety, family, school, housing, money, legal, elders, veterans |
| South Dakota | 3 | 39 | published | safety, recovery, family, housing, money, legal, elders, veterans, community |
| North Carolina | 4 | 24 | published | health, recovery, legal, elders |
| Nevada | 4 | 50 | published | safety, recovery, school, housing, money, legal, veterans |
| Arizona | 4 | 123 | todo | safety, family, school, housing, money, work, legal, nation, elders, veterans, community |
| Montana | 5 | 48 | todo | safety, recovery, family, school, housing, money, work, legal, nation, elders, veterans, community |
| New Mexico | 5 | 69 | published | safety, recovery, school, housing, legal, elders, veterans, community |
| Alaska | 5 | 558 | todo | housing, nation, elders, veterans, community |
| Ohio | 8 | 0 | todo | safety, health, housing, money, legal, nation, elders, veterans |
| California | 9 | 250 | todo | safety, family, school, housing, money, work, legal, nation, elders, veterans, community |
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
- **VT: Vermont Commission on Native American Affairs (listing)** (tried 2026-12-13). Neither the Governor's boards page nor the commission's own site gives a general address, phone or email (only commissioner biographies). Maquam Bay of Missisquoi is on the Labor Department's 2019 grantee list but not the October 2023 list. Next: Find a general contact for the commission on vcnaa.vermont.gov, then add data/resources/vt.json.
- **ID: Nez Perce Tribe and Shoshone-Bannock Tribes WIOA Section 166 programs** (tried 2026-12-13). Both appear on the Labor Department's 2019 directory and on an undated grantee list, but not on its October 2023 list, so it is not clear they still hold the grant. Next: Confirm on each tribe's own site that it runs a WIOA employment program, then add data/resources/id.json.
- **ME: Maine Indian Tribal-State Commission (listing)** (tried 2026-12-13). The state ethics page about the commission could not be read (the site returned an error). Next: Find the commission's own page and contact, then add it to data/resources/me.json.
- **US: Older Americans Act Title VI (Native elder) programs by state** (tried 2026-12-13). ACL publishes Title VI programs only as a weekly spreadsheet of named directors and tribal leaders; the grantees are the tribes whose offices are already on each state page. Next: If elder-program listings are wanted, read the spreadsheet for program-level phone numbers only (no staff names) and add one listing per program.
