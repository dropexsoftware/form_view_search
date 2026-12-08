# Form View Search

Add a client-side search box above relational list views inside form views for selected models, making it quick to find records in one2many and many2many lists without leaving the form.

## Table of Contents

- [Features](#features)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [License](#license)
- [Credits](#credits)
- [Support](#support)
- [Screenshots](#screenshots)

## Features

- Search box injected above relational list views (one2many / many2many) inside form views.
- Search only applies to models explicitly selected by an administrator.
- Client-side filtering — no server round-trips needed while typing.
- Sticky search panel that stays visible while scrolling through long lists.
- Configurable from **Settings > Form View Search > Searchable Form Lists**.

## Installation

1. Copy the `form_view_search` folder into your Odoo addons path (e.g. `/custom_addons`).
2. Update the module list in Odoo.
3. Install the **Form View Search** module from the Apps menu.

## Configuration

1. Go to **Settings > Form View Search > Searchable Form Lists**.
2. Select the models (`ir.model` records) for which you want a searchable form list.
3. Open any form view that contains a relational list for one of the selected models — a search box appears above the list table.

## Usage

- Type in the search box to filter the rows of the relational list below it.
- The filter matches against the visible text content of each row.
- Clearing the box restores the full list.

## License

AGPL-3

## Credits

**Author:** Dropex Software

## Support

Bugs and feature requests are tracked on GitHub Issues.

## Screenshots

![Screenshot 1](static/description/assets/screenshots/Screenshot1.png)

![Screenshot 2](static/description/assets/screenshots/Screenshot2.png)

![Screenshot 3](static/description/assets/screenshots/Screenshot3.png)

![Screenshot 4](static/description/assets/screenshots/Screenshot4.png)

![Screenshot 5](static/description/assets/screenshots/Screenshot5.png)

![Screenshot 6](static/description/assets/screenshots/Screenshot6.png)