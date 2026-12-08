from odoo import api, fields, models


class ResConfigSettings(models.TransientModel):
    _inherit = "res.config.settings"

    form_view_search_model_ids = fields.Many2many(
        related="company_id.form_view_search_model_ids",
        string="Models with searchable form lists",
        readonly=False,
    )



class IrModel(models.Model):
    _inherit = "ir.model"

    @api.model
    def get_form_view_search_models(self):
        """Return configured form models to the web client."""
        company = self.env.company
        return company.form_view_search_model_ids.mapped("model")
