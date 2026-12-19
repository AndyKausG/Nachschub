"""Config flow for Nachschub."""

from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant.config_entries import (
    ConfigEntry,
    ConfigFlow,
    ConfigFlowResult,
    OptionsFlow,
)
from homeassistant.core import callback

from .const import CONF_WARN_DAYS, DEFAULT_WARN_DAYS, DOMAIN


class NachschubConfigFlow(ConfigFlow, domain=DOMAIN):
    """Single-instance flow without input fields."""

    VERSION = 1

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> OptionsFlow:
        return NachschubOptionsFlow()

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Confirm the setup."""
        if self._async_current_entries():
            return self.async_abort(reason="single_instance_allowed")
        if user_input is not None:
            return self.async_create_entry(title="Nachschub", data={})
        return self.async_show_form(step_id="user")


class NachschubOptionsFlow(OptionsFlow):
    """Warning threshold for best-before dates."""

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        if user_input is not None:
            return self.async_create_entry(data=user_input)
        current = self.config_entry.options.get(CONF_WARN_DAYS, DEFAULT_WARN_DAYS)
        return self.async_show_form(
            step_id="init",
            data_schema=vol.Schema(
                {
                    vol.Required(CONF_WARN_DAYS, default=current): vol.All(
                        vol.Coerce(int), vol.Range(min=0, max=365)
                    )
                }
            ),
        )
