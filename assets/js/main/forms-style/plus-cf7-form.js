/**
 * Contact Form 7 widget: rebuilds the radio, checkbox, acceptance and file fields so they can be styled.
 */
(function ($) {
	'use strict';

	$(document).ready(function () {
		plus_cf7_form();
	});
})(jQuery);

function plus_cf7_form() {
	var $ = jQuery;

	$('.theplus-contact-form').each(function () {
		// Numbers the radio buttons, so every label points at its own field.
		var index = 0;

		// Each form is rebuilt once, even when the editor runs this again.
		if (!$(this).hasClass('tp-form-loaded')) {
			// Radio buttons.
			$('.wpcf7-form-control.wpcf7-radio .wpcf7-list-item', this).each(function () {
				var text = $(this).find('.wpcf7-list-item-label').text();
				$(this).find('.wpcf7-list-item-label').remove();

				var $input = $('input[type="radio"]', this);
				if ($input.parent().is('label')) {
					$input.unwrap();
				}

				var name = $(this).find('input[type="radio"]').attr('name');

				$(this).append($('<label class="input__radio_btn"></label>').attr('for', name + index).text(text).append('<div class="fas fa-check  toggle-button__icon"></div>'));
				$(this).find('input[type="radio"]').attr('id', name + index);
				$(this).find('input[type="radio"]').addClass('input-radio-check');
				$(this).parents('.wpcf7-form-control-wrap').addClass('plus-checkbox');
				index++;
			});

			// Checkboxes, acceptance boxes and file fields share one count.
			var index = 0;

			// Checkboxes.
			$('.wpcf7-form-control.wpcf7-checkbox .wpcf7-list-item', this).each(function () {
				var text = $(this).find('.wpcf7-list-item-label').text();
				$(this).find('.wpcf7-list-item-label').remove();

				var $input = $('input[type="checkbox"]', this);
				if ($input.parent().is('label')) {
					$input.unwrap();
				}

				$(this).append($('<label class="input__checkbox_btn"></label>').attr('for', 'plus-checkbox' + index).text(text).append('<div class="fas fa-check toggle-button__icon"></div>'));
				$(this).find('input[type="checkbox"]').attr('id', 'plus-checkbox' + index);
				$(this).find('input[type="checkbox"]').addClass('input-checkbox-check');
				$(this).parents('.wpcf7-form-control-wrap').addClass('plus-checkbox');
				index++;
			});

			// Acceptance boxes. Their label can hold links, so its HTML is kept.
			$('.wpcf7-form-control.wpcf7-acceptance .wpcf7-list-item', this).each(function () {
				var html = $(this).find('.wpcf7-list-item-label').html();
				$(this).find('.wpcf7-list-item-label').remove();

				var $input = $('input[type="checkbox"]', this);
				if ($input.parent().is('label')) {
					$input.unwrap();
				}

				$(this).append('<label class="input__checkbox_btn" for="plus-checkbox' + index + '"><div class="fas fa-check toggle-button__icon"></div>' + html + '</label>');
				$(this).find('input[type="checkbox"]').attr('id', 'plus-checkbox' + index);
				$(this).find('input[type="checkbox"]').addClass('input-checkbox-check');
				$(this).parents('.wpcf7-form-control-wrap').addClass('plus-checkbox');
				index++;
			});

			// File fields.
			$(".wpcf7-form-control-wrap input[type='file']", this).each(function () {
				var name = $(this).attr('name');

				$(this).attr('id', name + index);
				$(this).attr('data-multiple-caption', '{count} files selected');
				$(this).parents('.wpcf7-form-control-wrap').append(
					$('<label class="input__file_btn">' +
						'<svg xmlns="http://www.w3.org/2000/svg" width="20" height="17" viewBox="0 0 20 17"><path d="M10 0l-5.2 4.9h3.3v5.1h3.8v-5.1h3.3l-5.2-4.9zm9.3 11.5l-3.2-2.1h-2l3.4 2.6h-3.5c-.1 0-.2.1-.2.1l-.8 2.3h-6l-.8-2.2c-.1-.1-.1-.2-.2-.2h-3.6l3.4-2.6h-2l-3.2 2.1c-.4.3-.7 1-.6 1.5l.6 3.1c.1.5.7.9 1.2.9h16.3c.6 0 1.1-.4 1.3-.9l.6-3.1c.1-.5-.2-1.2-.7-1.5z"></path></svg>' +
						'<span>Choose a file\u2026</span>' +
					'</label>').attr('for', name + index)
				);
				$(this).parents('.wpcf7-form-control-wrap').addClass('cf7-style-file');
				index++;
			});

			$(this).addClass('tp-form-loaded');
		}
	});
}
