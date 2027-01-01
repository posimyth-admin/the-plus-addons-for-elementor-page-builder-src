/**
 * Gravity Forms widget: adds the element that the styled checkboxes and radio buttons are drawn on.
 */
(function ($) {
	"use strict";

	$(document).ready(function () {
		if ($('.pt_plus_gravity_form .gform_wrapper .ginput_container_checkbox').length > 0) {
			$('.pt_plus_gravity_form .gform_wrapper .ginput_container_checkbox label').each(function () {
				var $label = $(this);
				var $input = $label.find('input[type="checkbox"]');

				if ($input != null) {
					$label.append('<span class="gravity_checkbox_label"></span>');
				}
			});
		}

		if ($('.pt_plus_gravity_form .gform_wrapper .ginput_container_radio').length > 0) {
			$('.pt_plus_gravity_form .gform_wrapper .ginput_container_radio label').each(function () {
				var $label = $(this);
				var $input = $label.find('input[type="radio"]');

				if ($input != null) {
					$label.append('<span class="gravity_radio_label"></span>');
				}
			});
		}
	});
})(jQuery);
