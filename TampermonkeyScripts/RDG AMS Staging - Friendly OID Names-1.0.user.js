// ==UserScript==
// @name         RDG AMS Staging - Friendly OID Names
// @namespace    https://rdg-staging-ams.unicard-uk.com/
// @description  Provides friendly OID name information for the RDG Staging AMS Web GUI
// @version      1.0
// @match        https://rdg-staging-ams.unicard-uk.com/*
// @updateURL    https://github.com/L3wDuu/UCScripts/raw/refs/heads/main/TampermonkeyScripts/RDG%20AMS%20Staging%20-%20Friendly%20OID%20Names-1.0.user.js
// @downloadURL  https://github.com/L3wDuu/UCScripts/raw/refs/heads/main/TampermonkeyScripts/RDG%20AMS%20Staging%20-%20Friendly%20OID%20Names-1.0.user.js
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const names = {
        248: "SEFT RSP Staging",
        249: "C2C Staging",
        261: "RSP Umbrella - Staging",
        265: "Chiltern Staging",
        266: "GA Staging",
        267: "LNER Staging",
        295: "EMT Staging",
        299: "SE Staging",
        306: "Northern Staging",
        311: "SWR Staging",
        325: "TPE Staging",
        326: "GWR Staging",
        327: "TfWR Staging",
        328: "WMT Staging",
        334: "AWC Staging",
        335: "CrossCountry Staging",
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
