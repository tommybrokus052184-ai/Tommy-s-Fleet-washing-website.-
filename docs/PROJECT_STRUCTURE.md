# Repository Inventory

This document records the repository layout and the purpose of each listed file or asset. Descriptions are based on the filenames and project structure; they do not claim to verify the contents of files that have not been inspected.

## Directory tree

```text
Tommys_GitHub_Ready_Repository/
├── README.md
├── CODE_FILE_LIST.md
├── GIT_COMMANDS.txt
├── LICENSE.txt
├── .gitignore
├── .github/
│   └── workflows/
│       └── pages.yml
├── website/
│   ├── index.html
│   ├── styles.css
│   ├── src/
│   │   ├── app.js
│   │   ├── vin-lookup.js
│   │   └── analytics.js
│   └── assets/
│       └── desktop_wireframe.png
├── data/
│   └── Tommys_COMPLETE_Pricing_Matrix.csv
├── documents/
│   ├── Tommys_EDITABLE_Excel_Pricing_Matrix_Website_v6.xlsx
│   ├── Tommys_V7_Website_Package.xlsx
│   ├── Tommys_FINAL_All_Vehicle_Individual_Prices_Catalog.docx
│   └── Tommys_FINAL_All_Vehicle_Individual_Prices_Catalog.pdf
├── docs/
│   └── V7_IMPLEMENTATION.md
└── scripts/
    ├── create_3tier_catalog.py
    ├── create_all_vehicle_catalog.py
    ├── create_all_vehicle_individual_catalog.py
    ├── create_complete_matrix.py
    ├── create_excel_pricing.py
    ├── create_marketing_pack.py
    └── extract_schema.py
```

## Root files

| Path | Inventory description |
| --- | --- |
| `README.md` | Project introduction and entry-point documentation. |
| `CODE_FILE_LIST.md` | Index of source-code files. |
| `GIT_COMMANDS.txt` | Git command reference for working with the project. |
| `LICENSE.txt` | Project license text. |
| `.gitignore` | Files and directories Git should ignore. |

## Website and deployment

| Path | Inventory description |
| --- | --- |
| `.github/workflows/pages.yml` | GitHub Actions workflow for the Pages deployment/build process. |
| `website/index.html` | Website page markup and entry point. |
| `website/styles.css` | Website presentation and layout styles. |
| `website/src/app.js` | Main website application logic. |
| `website/src/vin-lookup.js` | Vehicle identification number (VIN) lookup functionality. |
| `website/src/analytics.js` | Website analytics integration or related tracking logic. |
| `website/assets/desktop_wireframe.png` | Desktop wireframe image asset for the site. |

## Pricing data and customer documents

| Path | Inventory description |
| --- | --- |
| `data/Tommys_COMPLETE_Pricing_Matrix.csv` | CSV pricing matrix data source. |
| `documents/Tommys_EDITABLE_Excel_Pricing_Matrix_Website_v6.xlsx` | Editable Excel pricing matrix associated with website version 6. |
| `documents/Tommys_V7_Website_Package.xlsx` | Excel package associated with website version 7. |
| `documents/Tommys_FINAL_All_Vehicle_Individual_Prices_Catalog.docx` | Editable Word catalog of individual vehicle prices. |
| `documents/Tommys_FINAL_All_Vehicle_Individual_Prices_Catalog.pdf` | PDF edition of the individual vehicle prices catalog. |

## Documentation and scripts

| Path | Inventory description |
| --- | --- |
| `docs/V7_IMPLEMENTATION.md` | Implementation documentation for version 7. |
| `scripts/create_3tier_catalog.py` | Python script for generating a three-tier catalog. |
| `scripts/create_all_vehicle_catalog.py` | Python script for generating an all-vehicle catalog. |
| `scripts/create_all_vehicle_individual_catalog.py` | Python script for generating a catalog with individual vehicle prices. |
| `scripts/create_complete_matrix.py` | Python script for creating the complete pricing matrix. |
| `scripts/create_excel_pricing.py` | Python script for generating Excel pricing materials. |
| `scripts/create_marketing_pack.py` | Python script for generating marketing materials. |
| `scripts/extract_schema.py` | Python script for extracting a data or document schema. |
