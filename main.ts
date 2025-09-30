datalogger.onLogFull(function () {
	
})
basic.forever(function () {
	
})
basic.forever(function () {
    datalogger.log(datalogger.createCV("", 0))
    datalogger.setColumnTitles("")
    datalogger.mirrorToSerial(true)
    datalogger.deleteLog()
})
