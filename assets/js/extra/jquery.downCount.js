/**
 * downCount, adapted for the Countdown widget so its labels can be translated.
 *
 * Counts down to options.date and calls callback when the time is over.
 */
(function ($) {
	$.fn.downCount = function (options, callback) {
		var settings = $.extend(
			{
				date: null,
				offset: null,
				text_day: "days",
				text_hour: "hours",
				text_minute: "minutes",
				text_second: "seconds",
			},
			options
		);

		if (!settings.date) {
			$.error("Date is not defined.");
		}

		if (!Date.parse(settings.date)) {
			$.error("Incorrect date format, it should look like this, 12/24/2012 12:00:00.");
		}

		var $container = this;

		// The current time in the time zone given by settings.offset (hours from UTC).
		var currentDate = function () {
			var date = new Date();
			var utc = date.getTime() + date.getTimezoneOffset() * 60000;
			var local = new Date(utc + 3600000 * settings.offset);

			return local;
		};

		function countdown() {
			var target = new Date(settings.date);
			var current = currentDate();
			var difference = target - current;

			if (difference < 0) {
				clearInterval(interval);

				if (callback && typeof callback === "function") {
					callback();
				}

				return;
			}

			var days = Math.floor(difference / 86400000);
			var hours = Math.floor((difference % 86400000) / 3600000);
			var minutes = Math.floor((difference % 3600000) / 60000);
			var seconds = Math.floor((difference % 60000) / 1000);

			// Always two digits.
			days = String(days).length >= 2 ? days : "0" + days;
			hours = String(hours).length >= 2 ? hours : "0" + hours;
			minutes = String(minutes).length >= 2 ? minutes : "0" + minutes;
			seconds = String(seconds).length >= 2 ? seconds : "0" + seconds;

			var ref_days = days === 1 ? "day" : settings.text_day;
			var ref_hours = hours === 1 ? "hour" : settings.text_hour;
			var ref_minutes = minutes === 1 ? "minute" : settings.text_minute;
			var ref_seconds = seconds === 1 ? "second" : settings.text_second;

			$container.find(".days").text(days);
			$container.find(".hours").text(hours);
			$container.find(".minutes").text(minutes);
			$container.find(".seconds").text(seconds);

			$container.find(".days_ref").text(ref_days);
			$container.find(".hours_ref").text(ref_hours);
			$container.find(".minutes_ref").text(ref_minutes);
			$container.find(".seconds_ref").text(ref_seconds);
		}

		var interval = setInterval(countdown, 1000);
	};
})(jQuery);
