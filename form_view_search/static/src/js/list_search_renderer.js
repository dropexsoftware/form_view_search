/** @odoo-module **/

import { onMounted, onPatched, onWillStart } from "@odoo/owl";
import { patch } from "@web/core/utils/patch";
import { useService } from "@web/core/utils/hooks";
import { ListRenderer } from "@web/views/list/list_renderer";

let searchableModelsPromise;

patch(ListRenderer.prototype, {
    setup() {
        super.setup(...arguments);

        const parentModel = this.props.list._parent?.resModel;
        const orm = useService("orm");
        this.searchableFormModel = false;
        this.formViewSearchQuery = "";

        // Retrieve form view search models
        onWillStart(async () => {
            if (parentModel) {
                searchableModelsPromise ||= orm.call("ir.model", "get_form_view_search_models");
                const modelNames = await searchableModelsPromise;
                this.searchableFormModel = modelNames.includes(parentModel);
            }
        });

        onMounted(() => this._ensureFormViewSearchInput());
        onPatched(() => this._ensureFormViewSearchInput());
    },

    // Function for ensure search input box appear
    _ensureFormViewSearchInput() {
        const root = this.rootRef.el;
        const table = this.tableRef.el;
        if (!root || !table || !this.searchableFormModel) {
            return;
        }

        let panel = root.querySelector(".o_form_view_search_panel");
        let input = panel?.querySelector(".o_form_view_search_input");
        if (!panel) {
            panel = document.createElement("div");
            panel.className = "o_form_view_search_panel mb-3 sticky-search";

            const inputGroup = document.createElement("div");
            inputGroup.className = "input-group";

            const icon = document.createElement("span");
            icon.className = "input-group-text";
            icon.setAttribute("aria-hidden", "true");
            const searchIcon = document.createElement("i");
            searchIcon.className = "fa fa-search";
            icon.append(searchIcon);

            input = document.createElement("input");
            input.type = "search";
            input.className = "form-control o_form_view_search_input";
            input.placeholder = "Search...";
            input.setAttribute("aria-label", "Search");
            input.addEventListener("input", (event) => {
                this.formViewSearchQuery = event.currentTarget.value.trim().toLocaleLowerCase();
                this._applyFormViewSearch();
            });

            inputGroup.append(icon, input);
            panel.append(inputGroup);
            table.before(panel);
        }
        input.value = this.formViewSearchQuery;
        this._applyFormViewSearch();
    },

    // Function to apply search filtering
    _applyFormViewSearch() {
        const root = this.rootRef.el;
        if (!root) {
            return;
        }

        for (const row of root.querySelectorAll("tbody tr.o_data_row")) {
            row.classList.toggle(
                "d-none",
                !row.textContent.toLocaleLowerCase().includes(this.formViewSearchQuery)
            );
        }
    },
});
