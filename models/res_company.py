from odoo import fields, models


class ResCompany(models.Model):
    _inherit = "res.company"

    form_view_search_model_ids = fields.Many2many(
        "ir.model",
        string="Models with searchable form lists",
    )
