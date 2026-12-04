$(document).ready(function(){

  
  function convertMillis(milliseconds, format) {
	  var days, hours, minutes, seconds, total_hours, total_minutes, total_seconds;
	  
	  total_seconds = parseInt(Math.floor(milliseconds / 1000));
	  total_minutes = parseInt(Math.floor(total_seconds / 60));
	  total_hours = parseInt(Math.floor(total_minutes / 60));
	  days = parseInt(Math.floor(total_hours / 24));

	  seconds = parseInt(total_seconds % 60);
	  minutes = parseInt(total_minutes % 60);
	  hours = parseInt(total_hours % 24);
	  
	  switch(format) {
	  case 's':
		return total_seconds;
	  case 'm':
		return total_minutes;
	  case 'h':
		return total_hours;
	  case 'd':
		return days;
	  default:
		return { d: days, h: hours, m: minutes, s: seconds };
		}
  };
  
  
  const days = $(".expert .time #days");
  const hours = $(".expert .time  #hours");
  const minutes = $(".expert .time  #minutes");
  const seconds = $(".expert .time  #seconds");  
  
  const days2 = $(".sam #days");
  const hours2 = $(".sam #hours");
  const minutes2 = $(".sam #minutes");
  const seconds2 = $(".sam #seconds");  
  
  
  const days3 = $(".pers #days");
  const hours3 = $(".pers #hours");
  const minutes3 = $(".pers #minutes");
  const seconds3 = $(".pers #seconds");  
  
  const targetDate = new Date($('section.price').data('lastdate'));
  
  window.setInterval( function(){
	// Where we check if 'now' is greater than the target date
    var date = Date.now();
    if (date > targetDate)
    {
		// Where we break
		//console.log("Expired");
		clearInterval();
    } else {
      // Where we set values
	  
      var millis = targetDate - date;
      var millisObject = convertMillis(millis);

      // Display values in HTML
      days.text(millisObject.d);
      hours.text(millisObject.h);
      minutes.text(millisObject.m);
      seconds.text(millisObject.s);

      // Display values in HTML
      days2.text(millisObject.d);
      hours2.text(millisObject.h);
      minutes2.text(millisObject.m);
      seconds2.text(millisObject.s);

      // Display values in HTML
      days3.text(millisObject.d);
      hours3.text(millisObject.h);
      minutes3.text(millisObject.m);
      seconds3.text(millisObject.s);

    };
  }, 1000);
  

}); 