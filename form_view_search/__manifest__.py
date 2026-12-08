{
    'name': 'Form View Search',
    'version': '18.0.1.0.0',
    'summary': 'Enhance search functionality in Odoo forms.',
    'description': """
        Search functionality for Odoo form views.
    """,
    'depends': ['base', 'base_setup', 'web'],
    'author': 'Dropex Software',
    'category': 'Tools',
    'data': ['views/res_config_settings_views.xml'],
    'installable': True,
    'license': 'AGPL-3',
    'images': ['static/description/banner.png'],
    'assets': {
        'web.assets_backend': [
            'form_view_search/static/src/js/list_search_renderer.js',
            'form_view_search/static/src/css/form_view_search.css',
        ],
    },
    'installable': True,
    'application': False,
}
