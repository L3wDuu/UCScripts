// ==UserScript==
// @name         RDG AMS Production - Friendly OID Names
// @namespace    https://rdg-production-ams.unicard-uk.com/
// @description  Provides friendly OID name information for the RDG Production AMS Web GUI
// @version      1.0
// @match        https://rdg-production-ams.unicard-uk.com/*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const names = {
      109: "SWR Production",
      246: "RSP Production",
      247: "C2C Production",
      260: "Umbrella Production",
      262: "Chiltern Production",
      263: "GA Production",
      264: "LNER Production",
      285: "XC Production",
      286: "TfWR Production",
      287: "GWR Production",
      288: "TPE Production",
      289: "SE Production",
      290: "AWC Production",
      305: "Northern Production",
      314: "WMT Production",
      331: "EMR Production",

    };

    function renameOptions() {
        const select = document.querySelector("#oid-select");
        if (!select) return;

        [...select.options].forEach(option => {
            const match = option.text.match(/^(\d+)\s*-/);

            if (!match) return;

            const oid = match[1];

            if (names[oid]) {
                option.text = `OID ${oid} - ${names[oid]}`;
            }
        });
    }

    renameOptions();

    new MutationObserver(renameOptions).observe(document.body, {
        childList: true,
        subtree: true
    });
})();