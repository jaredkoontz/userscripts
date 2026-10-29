// ==UserScript==
// @name         hours for teams
// @namespace    https://www.hoursforteams.com
// @version      0.1
// @description  block pay wall
// @author       Jared
// @require  http://ajax.googleapis.com/ajax/libs/jquery/1.7.2/jquery.min.js
// @require  https://gist.github.com/raw/2625891/waitForKeyElements.js
// @match    https://www.hoursforteams.com
// @grant    GM_addStyle


pay_wall = ".trial-modal"

waitForKeyElements(pay_wall, actionFunction);

function actionFunction(jNode) {

    $(pay_wall).parent().remove();

}