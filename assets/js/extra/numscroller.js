/**
 * numscroller 1.0, adapted for the Number Counter widget.
 *
 * Counts a number up from data-min to data-max once it is scrolled into view.
 */
(function ($) {
	function numberRoller(slno) {
		var $number = $(".roller-title-number-" + slno);
		var min = parseFloat($number.attr("data-min"));
		var max = parseFloat($number.attr("data-max"));
		var delay = parseFloat($number.attr("data-delay"));
		var increment = parseInt($number.attr("data-increment"), 10);

		if (!isFinite(min) || !isFinite(max)) return;
		if (!isFinite(delay) || delay < 0) delay = 0;

		// Milliseconds between two steps.
		var timeout = max > min ? (1000 * delay) / (max - min) : 0;

		numberRoll(slno, min, max, increment, timeout);
	}

	function numberRoll(slno, min, max, increment, timeout) {
		var el = $(".roller-title-number-" + slno);

		if (isFinite(increment) && increment > 0 && min <= max) {
			el.text(min);
			min = parseInt(min, 10) + increment;
			setTimeout(function () {
				numberRoll(slno, min, max, increment, timeout);
			}, timeout);
		} else {
			el.text(max);
		}
	}

	$(window).on("load", function () {
		$(document).scrollzipInit();
		$(document).rollerInit();
	});

	$(window).on("load scroll resize", function () {
		$(".numscroller").scrollzip({
			showFunction: function () {
				numberRoller($(this).attr("data-slno"));
			},
			wholeVisible: false,
		});
	});

	// A fixed point at the top of the screen; its offset is the scroll position.
	$.fn.scrollzipInit = function () {
		$("body").prepend("<div style='position:fixed;top:0px;left:0px;width:0;height:0;' id='scrollzipPoint'></div>");
	};

	// Numbers every counter on the page.
	$.fn.rollerInit = function () {
		var slno = 0;

		$(".numscroller").each(function () {
			slno++;
			$(this).attr("data-slno", slno);
			$(this).addClass("roller-title-number-" + slno);
		});
	};

	// Calls showFunction when an element comes into view and hideFunction when it leaves.
	$.fn.scrollzip = function (options) {
		var settings = $.extend(
			{
				showFunction: null,
				hideFunction: null,
				showShift: 0,
				wholeVisible: false,
				hideShift: 0,
			},
			options
		);

		return this.each(function () {
			$(this).addClass("scrollzip");

			if (
				typeof settings.showFunction == "function" &&
				$("#scrollzipPoint").length &&
				!$(this).hasClass("isShown") &&
				$(window).outerHeight() + $("#scrollzipPoint").offset().top - settings.showShift >
					$(this).offset().top + (settings.wholeVisible ? $(this).outerHeight() : 0) &&
				$("#scrollzipPoint").offset().top + (settings.wholeVisible ? $(this).outerHeight() : 0) <
					$(this).outerHeight() + $(this).offset().top - settings.showShift
			) {
				$(this).addClass("isShown");
				settings.showFunction.call(this);
			}

			if (
				typeof settings.hideFunction == "function" &&
				$("#scrollzipPoint").length &&
				$(this).hasClass("isShown") &&
				($(window).outerHeight() + $("#scrollzipPoint").offset().top - settings.hideShift <
					$(this).offset().top + (settings.wholeVisible ? $(this).outerHeight() : 0) ||
					$("#scrollzipPoint").offset().top + (settings.wholeVisible ? $(this).outerHeight() : 0) >
						$(this).outerHeight() + $(this).offset().top - settings.hideShift)
			) {
				$(this).removeClass("isShown");
				settings.hideFunction.call(this);
			}

			return this;
		});
	};
})(jQuery);
