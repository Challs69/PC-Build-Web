// for button color change
const clickBtn = document.querySelectorAll(".btns");


clickBtn.forEach((clickBtn) => {

    clickBtn.addEventListener("click", () => {
        // makes btn interactive
        clickBtn.classList.toggle("active")

    });

});

function resetingAllIntelBtns(){

    // reseting families btn

    rstFamiliesBtn.forEach((rstFamiliesBtn) => {
        rstFamiliesBtn.classList.remove("active")
    })

    //  reseting series btn also
    rstSeriesBtn.forEach((rstSeriesBtn) => {
        rstSeriesBtn.classList.remove("active")
    })

    // resting gene btn also
    rstGeneBtn.forEach((rstGeneBtn) => {
        rstGeneBtn.classList.remove("active")
    })

    // reseting suffix btn also

    rstSuffixBtn.forEach((rstSuffixBtn) => {
        rstSuffixBtn.classList.remove("active")
    })

    console.log("hi")
}

function removActiveFrAllInfo(){

    // series deactivate
    showIntelSeries.classList.remove("active")

    // gene deactivate
    showIntelGene.classList.remove("active")

    //suffix deactivate
    showIntelSuffix.classList.remove("active")

}

// reseting children button (series child)

const rstFamiliesBtn = document.querySelectorAll("#intel-families-choose .btns")

// to show intel famliy section

const intelBtn = document.getElementById("intelBtn")
const showSubSection = document.getElementById("intel-families-choose")

intelBtn.addEventListener("click", () => {

    // removing amd sec on click
    removeAmdSec()

    // removing child of child (seires)
    showIntelSeries.classList.remove("active")

    amdBtn.classList.remove("active")

    if(showSubSection.classList.contains("active")){
        
        showSubSection.classList.toggle("active")
        amdBtn.classList.remove("active")

        setTimeout(() => {
            showSubSection.classList.toggle("active")
        }, 100);
    } else {
        showSubSection.classList.toggle("active")
    }

    // reseting families btn

    rstFamiliesBtn.forEach((rstFamiliesBtn) => {
        rstFamiliesBtn.classList.remove("active")
    })

    //  reseting series btn also
    rstSeriesBtn.forEach((rstSeriesBtn) => {
        rstSeriesBtn.classList.remove("active")
    })

    // resting gene btn also
    rstGeneBtn.forEach((rstGeneBtn) => {
        rstGeneBtn.classList.remove("active")
    })

    // reseting suffix btn also

    rstSuffixBtn.forEach((rstSuffixBtn) => {
        rstSuffixBtn.classList.remove("active")
    })
    
});

// to show amd ...
const showAmdSeries = document.getElementById("amd-series-choose")
const amdBtn = document.getElementById("amdBtn")

amdBtn.addEventListener("click" , () => {

    removActiveFrAllInfo()
    intelBtn.classList.remove("active")
    showSubSection.classList.remove("active")
    resetingAllIntelBtns()
    removeUltraSec()

    if(showAmdSeries.classList.contains("active")){
        
        showAmdSeries.classList.toggle("active")
        amdBtn.classList.remove("active")

        setTimeout(() => {
            showAmdSeries.classList.toggle("active")
        }, 100);
    } else {
        showAmdSeries.classList.toggle("active")
    }

})


// reseting children button (series child)

const rstSeriesBtn = document.querySelectorAll("#intel-series-choose .btns")

// to show intel core series 

const showIntelSeries = document.getElementById("intel-series-choose")
const intelCoreBtn = document.getElementById("intelCoreBtn")

intelCoreBtn.addEventListener("click", () => {

    // removing child of child (gen)
    showIntelGene.classList.remove("active")

    //removing ultra section
    removeUltraSec()

    //removing ultra btn effect
    intelUltraBtn.classList.remove("active")

    if(showIntelSeries.classList.contains("active")){
        
        showIntelSeries.classList.toggle("active")
        intelUltraBtn.classList.remove("active")

        setTimeout(() => {
            showIntelSeries.classList.toggle("active")
        }, 100);
    } else {
        showIntelSeries.classList.toggle("active")
    }

    rstSeriesBtn.forEach((rstSeriesBtn) => {
        rstSeriesBtn.classList.remove("active")
    })

    // resting gene btn also
    rstGeneBtn.forEach((rstGeneBtn) => {
        rstGeneBtn.classList.remove("active")
    })

    // reseting suffix btn also

    rstSuffixBtn.forEach((rstSuffixBtn) => {
        rstSuffixBtn.classList.remove("active")
    })

    // reseting ultra series
    rstUltraTier.forEach((rstUltraTier) => {
        rstUltraTier.classList.remove("active")
    })

})

// to show intel ultra series

const showIntelUTiers = document.getElementById("intel-ultra-tier-choose")
const intelUltraBtn = document.getElementById("intelUltraBtn")

intelUltraBtn.addEventListener("click", () => {

    // removing child of child (gen)
    showIntelGene.classList.remove("active")

    //removing core sec
    removeCoreSec()

    //removing intel btn effect
    intelCoreBtn.classList.remove("active")

    if(showIntelUTiers.classList.contains("active")){
        
        showIntelUTiers.classList.toggle("active")
        intelCoreBtn.classList.remove("active")

        setTimeout(() => {
            showIntelUTiers.classList.toggle("active")
        }, 100);
    } else {
        showIntelUTiers.classList.toggle("active")
    }

    rstSeriesBtn.forEach((rstSeriesBtn) => {
        rstSeriesBtn.classList.remove("active")
    })

    // resting gene btn also
    rstGeneBtn.forEach((rstGeneBtn) => {
        rstGeneBtn.classList.remove("active")
    })

    // reseting suffix btn also

    rstSuffixBtn.forEach((rstSuffixBtn) => {
        rstSuffixBtn.classList.remove("active")
    })

})

// reseting children button (generation child)

const rstGeneBtn = document.querySelectorAll("#intel-gene-choose .btns")

// to show intel i3 genration

const showIntelGene = document.getElementById("intel-gene-choose")
const intelI3Btn = document.getElementById("intelI3Btn")

intelI3Btn.addEventListener("click", () => {

    // removing child of child(suffix)
    showIntelSuffix.classList.remove("active")
    
    if(showIntelGene.classList.contains("active")){
        
        showIntelGene.classList.toggle("active")
        intelI5Btn.classList.remove("active")
        intelI7Btn.classList.remove("active")
        intelI9Btn.classList.remove("active")
        
        setTimeout(() => {
            showIntelGene.classList.toggle("active")
        }, 100);
    } else {
        showIntelGene.classList.toggle("active")
    }

    rstGeneBtn.forEach((rstGeneBtn) => {
        rstGeneBtn.classList.remove("active")
    })

    // reseting suffix btn also

    rstSuffixBtn.forEach((rstSuffixBtn) => {
        rstSuffixBtn.classList.remove("active")
    })

})

// to show intel i5 generation

const intelI5Btn = document.getElementById("intelI5Btn")

intelI5Btn.addEventListener("click" , () => {

    // removing child of child(suffix)
    showIntelSuffix.classList.remove("active")

    if(showIntelGene.classList.contains("active")){
        
        showIntelGene.classList.toggle("active")
        intelI3Btn.classList.remove("active")
        intelI7Btn.classList.remove("active")
        intelI9Btn.classList.remove("active")
        
        setTimeout(() => {
            showIntelGene.classList.toggle("active")
        }, 100);
    } else {
        showIntelGene.classList.toggle("active")
    }

    rstGeneBtn.forEach((rstGeneBtn) => {
        rstGeneBtn.classList.remove("active")
    })

    // reseting suffix btn also

    rstSuffixBtn.forEach((rstSuffixBtn) => {
        rstSuffixBtn.classList.remove("active")
    })

})

// to show intel i7 generation

const intelI7Btn = document.getElementById("intelI7Btn")

intelI7Btn.addEventListener("click" , () => {

    // removing child of child(suffix)
    showIntelSuffix.classList.remove("active")

    if(showIntelGene.classList.contains("active")){
        
        showIntelGene.classList.toggle("active")
        intelI5Btn.classList.remove("active")
        intelI3Btn.classList.remove("active")
        intelI9Btn.classList.remove("active")
        
        setTimeout(() => {
            showIntelGene.classList.toggle("active")
        }, 100);
    } else {
        showIntelGene.classList.toggle("active")
    }

    rstGeneBtn.forEach((rstGeneBtn) => {
        rstGeneBtn.classList.remove("active")
    })

    // reseting suffix btn also

    rstSuffixBtn.forEach((rstSuffixBtn) => {
        rstSuffixBtn.classList.remove("active")
    })

})

// to show intel i9 generation

const intelI9Btn = document.getElementById("intelI9Btn")

intelI9Btn.addEventListener("click" , () => {

    // removing child of child(suffix)
    showIntelSuffix.classList.remove("active")

    if(showIntelGene.classList.contains("active")){
        
        showIntelGene.classList.toggle("active")
        intelI3Btn.classList.remove("active")
        intelI7Btn.classList.remove("active")
        intelI5Btn.classList.remove("active")
        
        setTimeout(() => {
            showIntelGene.classList.toggle("active")
        }, 100);
    } else {
        showIntelGene.classList.toggle("active")
    }

    rstGeneBtn.forEach((rstGeneBtn) => {
        rstGeneBtn.classList.remove("active")
    })

    // reseting suffix btn also

    rstSuffixBtn.forEach((rstSuffixBtn) => {
        rstSuffixBtn.classList.remove("active")
    })

})

// reseting children button (suffix child)

const rstSuffixBtn = document.querySelectorAll("#suffixCardContainer .btns")

// to show 12th gen suffix

const showIntelSuffix = document.getElementById("suffix-choose")
const intel12GenBtn = document.getElementById("intel12Btn")

intel12GenBtn.addEventListener("click" , () => {

    if(showIntelSuffix.classList.contains("active")){
        
        showIntelSuffix.classList.toggle("active")
        intel13GenBtn.classList.remove("active")
        intel14GenBtn.classList.remove("active")
        
        setTimeout(() => {
            showIntelSuffix.classList.toggle("active")
        }, 100);
    } else {
        showIntelSuffix.classList.toggle("active")
    }

    rstSuffixBtn.forEach((rstSuffixBtn) => {
        rstSuffixBtn.classList.remove("active")
    })

})

// to show 13 gen suffix

const intel13GenBtn = document.getElementById("intel13Btn")

intel13GenBtn.addEventListener("click" , () => {
    isIntel12GenActive = false
    console.log(isIntel12GenActive)

    if(showIntelSuffix.classList.contains("active")){
        
        showIntelSuffix.classList.toggle("active")
        intel14GenBtn.classList.remove("active")
        intel12GenBtn.classList.remove("active")
        
        setTimeout(() => {
            showIntelSuffix.classList.toggle("active")
        }, 100);
    } else {
        showIntelSuffix.classList.toggle("active")
    }

    rstSuffixBtn.forEach((rstSuffixBtn) => {
        rstSuffixBtn.classList.remove("active")
    })

})

// to show 14 gen suffix

const intel14GenBtn = document.getElementById("intel14Btn")

intel14GenBtn.addEventListener("click" , () => {

    if(showIntelSuffix.classList.contains("active")){
        
        showIntelSuffix.classList.toggle("active")
        intel13GenBtn.classList.remove("active")
        intel12GenBtn.classList.remove("active")
        
        setTimeout(() => {
            showIntelSuffix.classList.toggle("active")
        }, 100);
    } else {
        showIntelSuffix.classList.toggle("active")
    }

    rstSuffixBtn.forEach((rstSuffixBtn) => {
        rstSuffixBtn.classList.remove("active")
    })

})



// them intel pop info elements 
const iseriesInfoPop = document.getElementById("iseries")
const igenInfoPop = document.getElementById("igen")
const iskuInfoPop = document.getElementById("isku")
const isuffixInfoPop = document.getElementById("isuffix")

const hoverBtns = document.querySelectorAll(".parts")

hoverBtns.forEach((hoverBtns) => {

    hoverBtns.addEventListener("mouseenter" , () => {

        if(hoverBtns.id === "btnISeries"){

            iseriesInfoPop.classList.add("active")

        } else if(hoverBtns.id === "btnIGen"){

            igenInfoPop.classList.add("active")

        } else if(hoverBtns.id === "btnISku"){

            iskuInfoPop.classList.add("active")

        } else if(hoverBtns.id === "btnISuffix"){

            isuffixInfoPop.classList.add("active")

        }

    })

    hoverBtns.addEventListener("mouseleave" , () => {

        if(hoverBtns.id === "btnISeries"){

            iseriesInfoPop.classList.remove("active")

        } else if(hoverBtns.id === "btnIGen"){

            igenInfoPop.classList.remove("active")

        } else if(hoverBtns.id === "btnISku"){

            iskuInfoPop.classList.remove("active")

        } else if(hoverBtns.id === "btnISuffix"){

            isuffixInfoPop.classList.remove("active")

        }

    })

})

// them amd pop info elements 
const aseriesInfoPop = document.getElementById("aseries")
const agenInfoPop = document.getElementById("agen")
const askuInfoPop = document.getElementById("asku")
const asuffixInfoPop = document.getElementById("asuffix")

hoverBtns.forEach((hoverBtns) => {

    hoverBtns.addEventListener("mouseenter" , () => {

        if(hoverBtns.id === "btnASeries"){

            aseriesInfoPop.classList.add("active")

        } else if(hoverBtns.id === "btnAGen"){

            agenInfoPop.classList.add("active")

        } else if(hoverBtns.id === "btnASku"){

            askuInfoPop.classList.add("active")

        } else if(hoverBtns.id === "btnASuffix"){

            asuffixInfoPop.classList.add("active")

        }

    })

    hoverBtns.addEventListener("mouseleave" , () => {

        if(hoverBtns.id === "btnASeries"){

            aseriesInfoPop.classList.remove("active")

        } else if(hoverBtns.id === "btnAGen"){

            agenInfoPop.classList.remove("active")

        } else if(hoverBtns.id === "btnASku"){

            askuInfoPop.classList.remove("active")

        } else if(hoverBtns.id === "btnASuffix"){

            asuffixInfoPop.classList.remove("active")

        }

    })

})


// intel ultra shows series

// to show ultra 5 series 

const showIntelUSeries = document.getElementById("intel-ultra-series-choose")
const intelUT5Btn = document.getElementById("intelUT5Btn")

intelUT5Btn.addEventListener("click" , () => {

    //removing child of child (ultra child)
    showIntelUSuffix.classList.remove("active")

    if(showIntelUSeries.classList.contains("active")){
        
        showIntelUSeries.classList.toggle("active")
        intelUT7Btn.classList.remove("active")
        intelUT9Btn.classList.remove("active")
        
        setTimeout(() => {
            showIntelUSeries.classList.toggle("active")
        }, 100);
    } else {
        showIntelUSeries.classList.toggle("active")
    }

    rstUSeriesBtn.forEach((rstUSeriesBtn) => {
        rstUSeriesBtn.classList.remove("active")
    })

})

// to show ultra 7 series

const intelUT7Btn = document.getElementById("intelUT7Btn")

intelUT7Btn.addEventListener("click" , () => {

    //removing child of child (ultra child)
    showIntelUSuffix.classList.remove("active")

    if(showIntelUSeries.classList.contains("active")){
        
        showIntelUSeries.classList.toggle("active")
        intelUT5Btn.classList.remove("active")
        intelUT9Btn.classList.remove("active")
        
        setTimeout(() => {
            showIntelUSeries.classList.toggle("active")
        }, 100);
    } else {
        showIntelUSeries.classList.toggle("active")
    }

    rstUSeriesBtn.forEach((rstUSeriesBtn) => {
        rstUSeriesBtn.classList.remove("active")
    })

})

//to show ultra 9 series

const intelUT9Btn = document.getElementById("intelUT9Btn")

intelUT9Btn.addEventListener("click" , () => {

    //removing child of child (ultra child)
    showIntelUSuffix.classList.remove("active")

    if(showIntelUSeries.classList.contains("active")){
        
        showIntelUSeries.classList.toggle("active")
        intelUT5Btn.classList.remove("active")
        intelUT7Btn.classList.remove("active")
        
        setTimeout(() => {
            showIntelUSeries.classList.toggle("active")
        }, 100);
    } else {
        showIntelUSeries.classList.toggle("active")
    }

    rstUSeriesBtn.forEach((rstUSeriesBtn) => {
        rstUSeriesBtn.classList.remove("active")
    })

})

//to show ultra suffix

//Ultra series 2 suffix

const showIntelUSuffix = document.getElementById("ultra-suffix-choose")
const intelUS1Btn = document.getElementById("intelUS1Btn")

intelUS1Btn.addEventListener("click" , () => {

    if(showIntelUSuffix.classList.contains("active")){
        
        showIntelUSuffix.classList.toggle("active")
        intelUS2Btn.classList.remove("active")
        intelUS3Btn.classList.remove("active")
        
        setTimeout(() => {
            showIntelUSuffix.classList.toggle("active")
        }, 100);
    } else {
        showIntelUSuffix.classList.toggle("active")
    }

    rstSuffixBtn.forEach((rstSuffixBtn) => {
        rstSuffixBtn.classList.remove("active")
    })

})

//Ultra series 2 suffix

const intelUS2Btn = document.getElementById("intelUS2Btn")

intelUS2Btn.addEventListener("click" , () => {

    if(showIntelUSuffix.classList.contains("active")){
        
        showIntelUSuffix.classList.toggle("active")
        intelUS1Btn.classList.remove("active")
        intelUS3Btn.classList.remove("active")
        
        setTimeout(() => {
            showIntelUSuffix.classList.toggle("active")
        }, 100);
    } else {
        showIntelUSuffix.classList.toggle("active")
    }

    rstSuffixBtn.forEach((rstSuffixBtn) => {
        rstSuffixBtn.classList.remove("active")
    })

})

//Ultra series 3 suffix

const intelUS3Btn = document.getElementById("intelUS3Btn")

intelUS3Btn.addEventListener("click" , () => {

    if(showIntelUSuffix.classList.contains("active")){
        
        showIntelUSuffix.classList.toggle("active")
        intelUS1Btn.classList.remove("active")
        intelUS2Btn.classList.remove("active")
        
        setTimeout(() => {
            showIntelUSuffix.classList.toggle("active")
        }, 100);
    } else {
        showIntelUSuffix.classList.toggle("active")
    }

    rstSuffixBtn.forEach((rstSuffixBtn) => {
        rstSuffixBtn.classList.remove("active")
    })

})

// reseting all series of ultra 

const rstUSeriesBtn = document.querySelectorAll("#intel-ultra-series-choose .btns")

//remove intel ultra section

function removeUltraSec(){
    showIntelUSuffix.classList.remove("active")
    showIntelUSeries.classList.remove("active")
    showIntelUTiers.classList.remove("active")
}

//remove intel ultra section

function removeCoreSec(){
    showIntelSeries.classList.remove("active")
    showIntelGene.classList.remove("active")
    showIntelSuffix.classList.remove("active")
}

// reseting all utra tiers
const rstUltraTier = document.querySelectorAll("#intel-ultra-tier-choose .btns")

// amd btns

// to show amd gen

const showAmdGen = document.getElementById("amd-gene-choose")

//to show amd series 3 gen

const amdRy3Btn = document.getElementById("amdRy3Btn")

amdRy3Btn.addEventListener("click" , () => {

    showAmdSuffix.classList.remove("active")

    if(showAmdGen.classList.contains("active")){
        
        showAmdGen.classList.toggle("active")
        amdRy7Btn.classList.remove("active")
        amdRy5Btn.classList.remove("active")
        amdRy9Btn.classList.remove("active")
        
        setTimeout(() => {
            showAmdGen.classList.toggle("active")
        }, 100);
    } else {
        showAmdGen.classList.toggle("active")
    }

    rstSuffixBtn.forEach((rstSuffixBtn) => {
        rstSuffixBtn.classList.remove("active")
    })

    rstAmdGen.forEach((rstAmdGen) => {
        rstAmdGen.classList.remove("active")
    })

})

//to show amd series 5 gen

const amdRy5Btn = document.getElementById("amdRy5Btn")

amdRy5Btn.addEventListener("click" , () => {

    showAmdSuffix.classList.remove("active")

    if(showAmdGen.classList.contains("active")){
        
        showAmdGen.classList.toggle("active")
        amdRy3Btn.classList.remove("active")
        amdRy7Btn.classList.remove("active")
        amdRy9Btn.classList.remove("active")
        
        setTimeout(() => {
            showAmdGen.classList.toggle("active")
        }, 100);
    } else {
        showAmdGen.classList.toggle("active")
    }

    rstSuffixBtn.forEach((rstSuffixBtn) => {
        rstSuffixBtn.classList.remove("active")
    })

    rstAmdGen.forEach((rstAmdGen) => {
        rstAmdGen.classList.remove("active")
    })

})

//to show amd series 7 gen

const amdRy7Btn = document.getElementById("amdRy7Btn")

amdRy7Btn.addEventListener("click" , () => {

    showAmdSuffix.classList.remove("active")

    if(showAmdGen.classList.contains("active")){
        
        showAmdGen.classList.toggle("active")
        amdRy3Btn.classList.remove("active")
        amdRy5Btn.classList.remove("active")
        amdRy9Btn.classList.remove("active")
        
        setTimeout(() => {
            showAmdGen.classList.toggle("active")
        }, 100);
    } else {
        showAmdGen.classList.toggle("active")
    }

    rstSuffixBtn.forEach((rstSuffixBtn) => {
        rstSuffixBtn.classList.remove("active")
    })

    rstAmdGen.forEach((rstAmdGen) => {
        rstAmdGen.classList.remove("active")
    })

})

//to show amd series 9 gen

const amdRy9Btn = document.getElementById("amdRy9Btn")

amdRy9Btn.addEventListener("click" , () => {

    showAmdSuffix.classList.remove("active")

    if(showAmdGen.classList.contains("active")){
        
        showAmdGen.classList.toggle("active")
        amdRy3Btn.classList.remove("active")
        amdRy7Btn.classList.remove("active")
        amdRy5Btn.classList.remove("active")
        
        setTimeout(() => {
            showAmdGen.classList.toggle("active")
        }, 100);
    } else {
        showAmdGen.classList.toggle("active")
    }

    rstSuffixBtn.forEach((rstSuffixBtn) => {
        rstSuffixBtn.classList.remove("active")
    })

    rstAmdGen.forEach((rstAmdGen) => {
        rstAmdGen.classList.remove("active")
    })

})


// to show amd suffix

const showAmdSuffix = document.getElementById("amd-suffix-choose")

// to show gen 5000 suffix
const amdGen5btn = document.getElementById("amdGen5Btn")

amdGen5btn.addEventListener("click" , () => {

    if(showAmdSuffix.classList.contains("active")){
        
        showAmdSuffix.classList.toggle("active")
        amdGen7btn.classList.remove("active")
        amdGen9btn.classList.remove("active")
        
        setTimeout(() => {
            showAmdSuffix.classList.toggle("active")
        }, 100);
    } else {
        showAmdSuffix.classList.toggle("active")
    }

    rstSuffixBtn.forEach((rstSuffixBtn) => {
        rstSuffixBtn.classList.remove("active")
    })

})

// to show gen 70000 suffix

const amdGen7btn = document.getElementById("amdGen7Btn")

amdGen7btn.addEventListener("click" , () => {

    if(showAmdSuffix.classList.contains("active")){
        
        showAmdSuffix.classList.toggle("active")
        amdGen5btn.classList.remove("active")
        amdGen9btn.classList.remove("active")
        
        setTimeout(() => {
            showAmdSuffix.classList.toggle("active")
        }, 100);
    } else {
        showAmdSuffix.classList.toggle("active")
    }

    rstSuffixBtn.forEach((rstSuffixBtn) => {
        rstSuffixBtn.classList.remove("active")
    })

})

// to show gen 9000 suffix

const amdGen9btn = document.getElementById("amdGen9Btn")

amdGen9btn.addEventListener("click" , () => {

    if(showAmdSuffix.classList.contains("active")){
        
        showAmdSuffix.classList.toggle("active")
        amdGen5btn.classList.remove("active")
        amdGen7btn.classList.remove("active")
        
        setTimeout(() => {
            showAmdSuffix.classList.toggle("active")
        }, 100);
    } else {
        showAmdSuffix.classList.toggle("active")
    }

    rstSuffixBtn.forEach((rstSuffixBtn) => {
        rstSuffixBtn.classList.remove("active")
    })

})


// to rst amd gen

const rstAmdGen = document.querySelectorAll("#amd-gene-choose .btns")

// remove amd sec

function removeAmdSec(){
    showAmdSuffix.classList.remove("active")
    showAmdGen.classList.remove("active")
    showAmdSeries.classList.remove("active")
}

// GPU SEC //

// NVIDIA clk btn => opens brands

const showNvidiaBrandSec = document.getElementById("nvidia-branding-choose")

const nvidiaBtn = document.getElementById("nvidiaBtn")

nvidiaBtn.addEventListener("click" , () => {

    if(showNvidiaBrandSec.classList.contains("active")){
        
        showNvidiaBrandSec.classList.toggle("active")
        
        setTimeout(() => {
            showNvidiaBrandSec.classList.toggle("active")
        }, 100);
    } else {
        showNvidiaBrandSec.classList.toggle("active")
    }

    rstSuffixBtn.forEach((rstSuffixBtn) => {
        rstSuffixBtn.classList.remove("active")
    })

})

// RTX clk Btn => opens nvidia gen 

const showNvidiaGenSec = document.getElementById("nvidia-Gen-choose")

const nvidiaRTXBtn = document.getElementById("nvidiaRTXBtn")
/*
nvidiaRTXBtn.addEventListener("click" , () => {

    if(showNvidiaGenSec.classList.contains("active")){
        
        showNvidiaGenSec.classList.toggle("active")
        
        setTimeout(() => {
            showNvidiaGenSec.classList.toggle("active")
        }, 100);
    } else {
        showNvidiaGenSec.classList.toggle("active")
    }

    rstSuffixBtn.forEach((rstSuffixBtn) => {
        rstSuffixBtn.classList.remove("active")
    })

})
*/    

// 20 Gen clk Btn => model num

const showNvidiaModelSec = document.getElementById("nvidia-Model-choose")

// making it for all gen btn

const allNvidiaGenBtn = document.querySelectorAll("#nvidia-Gen-choose .btns")

allNvidiaGenBtn.forEach((allNvidiaGenBtnX) => {

    allNvidiaGenBtnX.addEventListener("click" , (event) => {

        showNvidiaVRAMSec.classList.remove("active")

        if(showNvidiaModelSec.classList.contains("active")){
        
            showNvidiaModelSec.classList.toggle("active")
        
            setTimeout(() => {
                showNvidiaModelSec.classList.toggle("active")
            }, 100);
        } else {
            showNvidiaModelSec.classList.toggle("active")
        }

        //2050

        if(event.target.id === "nvidia20Gen"){
            allNvidiaGenBtn.forEach((deAct) => {
                deAct.classList.remove("active")
            })
            allNvidiaGenBtn[0].classList.add("active")

            allNvidiaVRAMCard.forEach((activate) => {
                activate.classList.add("active")
            })
            allNvidiaVRAMCard[4].classList.remove("active")
            allNvidiaVRAMCard[5].classList.remove("active")
            allNvidiaVRAMCard[6].classList.remove("active")
        }

        //3050

        if(event.target.id === "nvidia30Gen"){
            allNvidiaGenBtn.forEach((deAct) => {
                deAct.classList.remove("active")
            })
            allNvidiaGenBtn[1].classList.add("active")

            allNvidiaVRAMCard.forEach((activate) => {
                activate.classList.add("active")
            })
            allNvidiaVRAMCard[0].classList.remove("active")
            allNvidiaVRAMCard[4].classList.remove("active")
            allNvidiaVRAMCard[6].classList.remove("active")
        }

        //4050

        if(event.target.id === "nvidia40Gen"){
            allNvidiaGenBtn.forEach((deAct) => {
                deAct.classList.remove("active")
            })
            allNvidiaGenBtn[2].classList.add("active")

            allNvidiaVRAMCard.forEach((activate) => {
                activate.classList.add("active")
            })
            allNvidiaVRAMCard[0].classList.remove("active")
            allNvidiaVRAMCard[1].classList.remove("active")
            allNvidiaVRAMCard[6].classList.remove("active")
        }

        //5050

        if(event.target.id === "nvidia50Gen"){
            allNvidiaGenBtn.forEach((deAct) => {
                deAct.classList.remove("active")
            })
            allNvidiaGenBtn[3].classList.add("active")

            allNvidiaVRAMCard.forEach((activate) => {
                activate.classList.add("active")
            })
            allNvidiaVRAMCard[0].classList.remove("active")
            allNvidiaVRAMCard[1].classList.remove("active")
            allNvidiaVRAMCard[5].classList.remove("active")
        }

        showNvidiaVRAMSec.classList.remove("active")

        allNividiaModelBtn.forEach((rstBtn) => {
            rstBtn.classList.remove("active")
        })
    })

})


/*
const nvidia20GenBtn = document.getElementById("nvidia20Gen")

nvidia20GenBtn.addEventListener("click" , () => {

    if(showNvidiaModelSec.classList.contains("active")){
        
        showNvidiaModelSec.classList.toggle("active")
        
        setTimeout(() => {
            showNvidiaModelSec.classList.toggle("active")
        }, 100);
    } else {
        showNvidiaModelSec.classList.toggle("active")
    }

    rstSuffixBtn.forEach((rstSuffixBtn) => {
        rstSuffixBtn.classList.remove("active")
    })

})
*/

// 50 model clk btn => opens vram
/*

const showNvidiaVRAMSec = document.getElementById("nvidia-Vram-choose")

const nvidiaMD50Btn = document.getElementById("nvidiaMD50Btn")

nvidiaMD50Btn.addEventListener("click" , () => {

    if(showNvidiaVRAMSec.classList.contains("active")){
        
        showNvidiaVRAMSec.classList.toggle("active")
        
        setTimeout(() => {
            showNvidiaVRAMSec.classList.toggle("active")
        }, 100);
    } else {
        showNvidiaVRAMSec.classList.toggle("active")
    }

    rstSuffixBtn.forEach((rstSuffixBtn) => {
        rstSuffixBtn.classList.remove("active")
    })

})
*/


// trying to make something

// VRAM sec show

const showNvidiaVRAMSec = document.getElementById("nvidia-Vram-choose")

// taking all nvidia model btn

const allNividiaModelBtn = document.querySelectorAll("#nvidia-Model-choose .btns")

// taking all vram

const allNvidiaVRAMCard = document.querySelectorAll("#nvidia-Vram-choose .card")

allNividiaModelBtn.forEach((allNividiaModelBtnX) => {

    allNividiaModelBtnX.addEventListener("click" , (event) => {


        if(showNvidiaVRAMSec.classList.contains("active")){
        
            showNvidiaVRAMSec.classList.toggle("active")
        
            setTimeout(() => {
                showNvidiaVRAMSec.classList.toggle("active")
            }, 100);
        } else {
            showNvidiaVRAMSec.classList.toggle("active")
        }

        //50
        if(event.target.id === "nvidiaMD50Btn"){
            allNividiaModelBtn.forEach((deAct) => {
                deAct.classList.remove("active")
            })
            allNividiaModelBtn[0].classList.add("active")
        }

        //60
        if(event.target.id === "nvidiaMD60Btn"){
            allNividiaModelBtn.forEach((deAct) => {
                deAct.classList.remove("active")
            })
            allNividiaModelBtn[1].classList.add("active")
        }

        //60 Ti
        if(event.target.id === "nvidiaMD60TiBtn"){
            allNividiaModelBtn.forEach((deAct) => {
                deAct.classList.remove("active")
            })
            allNividiaModelBtn[2].classList.add("active")
        }

        //70
        if(event.target.id === "nvidiaMD70Btn"){
            allNividiaModelBtn.forEach((deAct) => {
                deAct.classList.remove("active")
            })
            allNividiaModelBtn[3].classList.add("active")
        }

        //70 Ti
        if(event.target.id === "nvidiaMD70TiBtn"){
            allNividiaModelBtn.forEach((deAct) => {
                deAct.classList.remove("active")
            })
            allNividiaModelBtn[4].classList.add("active")
        }

        //80
        if(event.target.id === "nvidiaMD80Btn"){
            allNividiaModelBtn.forEach((deAct) => {
                deAct.classList.remove("active")
            })
            allNividiaModelBtn[5].classList.add("active")
        }

        //90
        if(event.target.id === "nvidiaMD90Btn"){
            allNividiaModelBtn.forEach((deAct) => {
                deAct.classList.remove("active")
            })
            allNividiaModelBtn[6].classList.add("active")
        }

        rstVramBtn.forEach((rstBtn) => {
            rstBtn.classList.remove("active")
        })
    })

})

const rstVramBtn = document.querySelectorAll("#nvidia-Vram-choose .btns")

//getting every brand btn of nvidia
const allNvidiaBrandBtn = document.querySelectorAll("#nvidia-branding-choose .btns")

//GTX gen decler

const showNvidiaGTXGenSec = document.getElementById("nvidia-GTX-Gen-choose")

//on click GTX => show its gen

allNvidiaBrandBtn.forEach((btn) => {
    btn.addEventListener("click" , (event) => {
        if(event.target.id === "nvidiaRTXBtn"){

            showNvidiaGTXGenSec.classList.remove("active")
            showNvidiaGTXMNSec.classList.remove("active")
            showGTXVramSec.classList.remove("active")

            if(showNvidiaGenSec.classList.contains("active")){
        
                showNvidiaGenSec.classList.toggle("active")
        
                setTimeout(() => {
                    showNvidiaGenSec.classList.toggle("active")
                }, 100);
            } else {
                showNvidiaGenSec.classList.toggle("active")
            }

            allNvidiaBrandBtn[1].classList.remove("active")
            allNvidiaBrandBtn[0].classList.add("active")
        }

        if(event.target.id === "nvidiaGTXBtn"){
            
            removeRTXSec()

            allNvidiaGenBtn.forEach((deAct) => {
                deAct.classList.remove("active")
            })

            if(showNvidiaGTXGenSec.classList.contains("active")){
        
                showNvidiaGTXGenSec.classList.toggle("active")
        
                setTimeout(() => {
                    showNvidiaGTXGenSec.classList.toggle("active")
                }, 100);
            } else {
                showNvidiaGTXGenSec.classList.toggle("active")
            }

            allNvidiaBrandBtn[0].classList.remove("active")
            allNvidiaBrandBtn[1].classList.add("active")
        }
    })
})

// removing rtx sec
function removeRTXSec(){
    showNvidiaGenSec.classList.remove("active")
    showNvidiaModelSec.classList.remove("active")
    showNvidiaVRAMSec.classList.remove("active")
}

//Nvidia GTX Model num sec

const showNvidiaGTXMNSec = document.getElementById("nvidia-GTX-Model-choose")

//getting all gtx gen btn

const allGTXGenBtn = document.querySelectorAll("#nvidia-GTX-Gen-choose .btns")

allGTXGenBtn.forEach((Btn) => {
    Btn.addEventListener("click", (event) => {

        if(showNvidiaGTXMNSec.classList.contains("active")){
        
            showNvidiaGTXMNSec.classList.toggle("active")
        
            setTimeout(() => {
                showNvidiaGTXMNSec.classList.toggle("active")
            }, 100);
        } else {
            showNvidiaGTXMNSec.classList.toggle("active")
        }

        if(event.target.id === "nvidiaGTX10Gen"){
            allGTXGenBtn[1].classList.remove("active")
            allGTXGenBtn[0].classList.add("active")

            allGTXMNCard.forEach((activate) => {
                activate.classList.add("active")
            })
            for(let i = 7 ; i <= allGTXMNCard.length ; i++ ){
                allGTXMNCard[i].classList.remove("active")
            } 
        }

        if(event.target.id === "nvidiaGTX16Gen"){
            allGTXGenBtn[0].classList.remove("active")
            allGTXGenBtn[1].classList.add("active")

            allGTXMNCard.forEach((deActi) => {
                deActi.classList.remove("active")
            })
            allGTXMNCard[9].classList.add("active")
            allGTXMNCard[0].classList.add("active")
            allGTXMNCard[7].classList.add("active")
            allGTXMNCard[8].classList.add("active")
            allGTXMNCard[2].classList.add("active")
            allGTXMNCard[10].classList.add("active")
        }

    })
})

//getting all nvidia gtx mn card

const allGTXMNCard = document.querySelectorAll("#nvidia-GTX-Model-choose .card")

//getting all nvidia gtx mn card

const allGTXMNBtn = document.querySelectorAll("#nvidia-GTX-Model-choose .btns")

//to show GTX VRAM

const showGTXVramSec = document.getElementById("nvidia-GTX-Vram-choose")

allGTXMNBtn.forEach((Btn) => {
    Btn.addEventListener("click", (event) => {

        if(showGTXVramSec.classList.contains("active")){
        
            showGTXVramSec.classList.toggle("active")
        
            setTimeout(() => {
                showGTXVramSec.classList.toggle("active")
            }, 100);
        } else {
            showGTXVramSec.classList.toggle("active")
        }

        if(event.target.id === "nvidiaGTXMD50Btn"){
            allGTXMNBtn.forEach((deAct) => {
                deAct.classList.remove("active")
            })
            allGTXMNBtn[0].classList.add("active")
        }

        if(event.target.id === "nvidiaGTXMD50TiBtn"){
            allGTXMNBtn.forEach((deAct) => {
                deAct.classList.remove("active")
            })
            allGTXMNBtn[1].classList.add("active")
        }

        if(event.target.id === "nvidiaGTXMD60Btn"){
            allGTXMNBtn.forEach((deAct) => {
                deAct.classList.remove("active")
            })
            allGTXMNBtn[2].classList.add("active")
        }

        if(event.target.id === "nvidiaGTXMD70Btn"){
            allGTXMNBtn.forEach((deAct) => {
                deAct.classList.remove("active")
            })
            allGTXMNBtn[3].classList.add("active")
        }

        if(event.target.id === "nvidiaGTXMD70TiBtn"){
            allGTXMNBtn.forEach((deAct) => {
                deAct.classList.remove("active")
            })
            allGTXMNBtn[4].classList.add("active")
        }

        if(event.target.id === "nvidiaGTXMD80Btn"){
            allGTXMNBtn.forEach((deAct) => {
                deAct.classList.remove("active")
            })
            allGTXMNBtn[5].classList.add("active")
        }

        if(event.target.id === "nvidiaGTXMD80TiBtn"){
            allGTXMNBtn.forEach((deAct) => {
                deAct.classList.remove("active")
            })
            allGTXMNBtn[6].classList.add("active")
        }

        if(event.target.id === "nvidiaGTXMD30Btn"){
            allGTXMNBtn.forEach((deAct) => {
                deAct.classList.remove("active")
            })
            allGTXMNBtn[7].classList.add("active")
        }

        if(event.target.id === "nvidiaGTXMD50SuBtn"){
            allGTXMNBtn.forEach((deAct) => {
                deAct.classList.remove("active")
            })
            allGTXMNBtn[8].classList.add("active")
        }

        if(event.target.id === "nvidiaGTXMD60SuBtn"){
            allGTXMNBtn.forEach((deAct) => {
                deAct.classList.remove("active")
            })
            allGTXMNBtn[9].classList.add("active")
        }

        if(event.target.id === "nvidiaGTXMD60TiBtn"){
            allGTXMNBtn.forEach((deAct) => {
                deAct.classList.remove("active")
            })
            allGTXMNBtn[10].classList.add("active")
        }

    })
})

// taking all socket btns
const allMothSokBtn = document.querySelectorAll("#moth-socket-choose .btns")

// to show chipset sec

const showChipSec = document.getElementById("moth-chipset-choose")

allMothSokBtn.forEach((btn) => {

    btn.addEventListener("click" , (event) => {

        showMothSSDSec.classList.remove("active")
        showMothRAMSec.classList.remove("active")
        showFormSec.classList.remove("active")

        if(showChipSec.classList.contains("active")){
        
            showChipSec.classList.toggle("active")
        
            setTimeout(() => {
                showChipSec.classList.toggle("active")
            }, 100);
        } else {
            showChipSec.classList.toggle("active")
        }

        if(event.target.id === "mothSokintel17Btn"){
            allMothSokBtn.forEach((deact) => {
                deact.classList.remove("active")
                allMothSokBtn[0].classList.add("active")
            })
        }

        if(event.target.id === "mothSokintel18Btn"){
            allMothSokBtn.forEach((deact) => {
                deact.classList.remove("active")
                allMothSokBtn[1].classList.add("active")
            })
        }

        if(event.target.id === "mothSokAm4Btn"){
            allMothSokBtn.forEach((deact) => {
                deact.classList.remove("active")
                allMothSokBtn[2].classList.add("active")
            })
        }

        if(event.target.id === "mothSokAm5Btn"){
            allMothSokBtn.forEach((deact) => {
                deact.classList.remove("active")
                allMothSokBtn[3].classList.add("active")
            })
        }

        allMothChipBtn.forEach((deact) => {
            deact.classList.remove("active")
        })

        allMothFormBtn.forEach((deact) => {
            deact.classList.remove("active")
        })

        allMothRAMBtn.forEach((deact) => {
            deact.classList.remove("active")
        })

        allMothStorBtn.forEach((deact) => {
            deact.classList.remove("active")
        })

    })

})

// taking all chipset btns
const allMothChipBtn = document.querySelectorAll("#moth-chipset-choose .btns")

// to show form fact
const showFormSec = document.getElementById("moth-form-choose")

allMothChipBtn.forEach((btn) => {

    btn.addEventListener("click" , (event) => {

        showMothSSDSec.classList.remove("active")
        showMothRAMSec.classList.remove("active")


        if(showFormSec.classList.contains("active")){
        
            showFormSec.classList.toggle("active")
        
            setTimeout(() => {
                showFormSec.classList.toggle("active")
            }, 100);
        } else {
            showFormSec.classList.toggle("active")
        }

        if(event.target.id === "mothChipIntelHBtn"){
            allMothChipBtn.forEach((deact) => {
                deact.classList.remove("active")
                allMothChipBtn[0].classList.add("active")
            })
        }

        if(event.target.id === "mothChipIntelBBtn"){
            allMothChipBtn.forEach((deact) => {
                deact.classList.remove("active")
                allMothChipBtn[1].classList.add("active")
            })
        }

        if(event.target.id === "mothChipIntelZBtn"){
            allMothChipBtn.forEach((deact) => {
                deact.classList.remove("active")
                allMothChipBtn[2].classList.add("active")
            })
        }

        if(event.target.id === "mothChipAmdABtn"){
            allMothChipBtn.forEach((deact) => {
                deact.classList.remove("active")
                allMothChipBtn[3].classList.add("active")
            })
        }

        if(event.target.id === "mothChipAmdBBtn"){
            allMothChipBtn.forEach((deact) => {
                deact.classList.remove("active")
                allMothChipBtn[4].classList.add("active")
            })
        }

        if(event.target.id === "mothChipIntelZBtn"){
            allMothChipBtn.forEach((deact) => {
                deact.classList.remove("active")
                allMothChipBtn[5].classList.add("active")
            })
        }

        allMothFormBtn.forEach((deact) => {
            deact.classList.remove("active")
        })

        allMothRAMBtn.forEach((deact) => {
            deact.classList.remove("active")
        })

        allMothStorBtn.forEach((deact) => {
            deact.classList.remove("active")
        })

    })

})

// taking all form fact btns
const allMothFormBtn = document.querySelectorAll("#moth-form-choose .btns")

// to show form fact
const showMothRAMSec = document.getElementById("moth-RAM-choose")

allMothFormBtn.forEach((btn) => {

    btn.addEventListener("click" , (event) => {

        showMothSSDSec.classList.remove("active")

        if(showMothRAMSec.classList.contains("active")){
        
            showMothRAMSec.classList.toggle("active")
        
            setTimeout(() => {
                showMothRAMSec.classList.toggle("active")
            }, 100);
        } else {
            showMothRAMSec.classList.toggle("active")
        }

        if(event.target.id === "mothFormATXBtn"){
            allMothFormBtn.forEach((deact) => {
                deact.classList.remove("active")
                allMothFormBtn[0].classList.add("active")
            })
        }

        if(event.target.id === "mothFormMrATXBtn"){
            allMothFormBtn.forEach((deact) => {
                deact.classList.remove("active")
                allMothFormBtn[1].classList.add("active")
            })
        }

        if(event.target.id === "mothFormMiATXBtn"){
            allMothFormBtn.forEach((deact) => {
                deact.classList.remove("active")
                allMothFormBtn[2].classList.add("active")
            })
        }

        allMothRAMBtn.forEach((deact) => {
            deact.classList.remove("active")
        })

    })

})

// taking all RAM btns
const allMothRAMBtn = document.querySelectorAll("#moth-RAM-choose .btns")

// to show form fact
const showMothSSDSec = document.getElementById("moth-SSD-choose")

allMothRAMBtn.forEach((btn) => {

    btn.addEventListener("click" , (event) => {

        if(showMothSSDSec.classList.contains("active")){
        
            showMothSSDSec.classList.toggle("active")
        
            setTimeout(() => {
                showMothSSDSec.classList.toggle("active")
            }, 100);
        } else {
            showMothSSDSec.classList.toggle("active")
        }

        if(event.target.id === "mothDDR4Btn"){
            allMothRAMBtn.forEach((deact) => {
                deact.classList.remove("active")
                allMothRAMBtn[0].classList.add("active")
            })
        }

        if(event.target.id === "mothDDR5Btn"){
            allMothRAMBtn.forEach((deact) => {
                deact.classList.remove("active")
                allMothRAMBtn[1].classList.add("active")
            })
        }

        allMothStorBtn.forEach((deact) => {
            deact.classList.remove("active")
        })

    })

})

// ram sec

// taking all RAM types btns
const allRAMTypeBtn = document.querySelectorAll("#ram-type-choose .btns")

// to show ram cap btn
const showRamCapSec = document.getElementById("ram-capacity-choose")

const allRAMSpeedCard = document.querySelectorAll("#ram-speed-choose .card")

const allRAMCapCard = document.querySelectorAll("#ram-capacity-choose .card")

allRAMTypeBtn.forEach((btn) => {

    btn.addEventListener("click" , (event) => {

        showRamSpeedSec.classList.remove("active")
        showRamChanelSec.classList.remove("active")

        if(showRamCapSec.classList.contains("active")){
        
            showRamCapSec.classList.toggle("active")
        
            setTimeout(() => {
                showRamCapSec.classList.toggle("active")
            }, 100);
        } else {
            showRamCapSec.classList.toggle("active")
        }

        if(event.target.id === "ramDDR4Btn"){
            allRAMTypeBtn.forEach((deact) => {
                deact.classList.remove("active")
            })
            allRAMTypeBtn[0].classList.add("active")

            for(let i = 0; i < 2 ; i ++){
                allRAMSpeedCard[i].classList.add("active")
            }
            for(let i = 2; i < allRAMSpeedCard.length ; i ++){
                allRAMSpeedCard[i].classList.remove("active")
            }

            for(let i = 0; i < 3 ; i ++){
                allRAMCapCard[i].classList.add("active")
            }
            for(let i = 3; i < allRAMCapCard.length ; i ++){
                allRAMCapCard[i].classList.remove("active")
            }

        }

        if(event.target.id === "ramDDR5Btn"){
            allRAMTypeBtn.forEach((deact) => {
                deact.classList.remove("active")
            })
            allRAMTypeBtn[1].classList.add("active")

            for(let i = 0; i < 2 ; i ++){
                allRAMSpeedCard[i].classList.remove("active")
            }
            for(let i = 2; i < allRAMSpeedCard.length ; i ++){
                allRAMSpeedCard[i].classList.add("active")
            }

            for(let i = 0; i < allRAMCapCard.length ; i ++){
                allRAMCapCard[i].classList.add("active")
            }
        }

        allRAMSpeedBtn.forEach((deact) => {
            deact.classList.remove("active")
        })

        allRAMChanelBtn.forEach((deact) => {
            deact.classList.remove("active")
        })

        allRAMCapBtn.forEach((deact) => {
            deact.classList.remove("active")
        })

    })

})

// taking all RAM cap btns
const allRAMCapBtn = document.querySelectorAll("#ram-capacity-choose .btns")

// to show ram channel sec
const showRamChanelSec = document.getElementById("ram-channel-choose")

allRAMCapBtn.forEach((btn) => {

    btn.addEventListener("click" , (event) => {

        showRamSpeedSec.classList.remove("active")

        if(showRamChanelSec.classList.contains("active")){
        
            showRamChanelSec.classList.toggle("active")
        
            setTimeout(() => {
                showRamChanelSec.classList.toggle("active")
            }, 100);
        } else {
            showRamChanelSec.classList.toggle("active")
        }

        if(event.target.id === "ramCap8Btn"){
            allRAMCapBtn.forEach((deact) => {
                deact.classList.remove("active")
            })
            allRAMCapBtn[0].classList.add("active")
        }

        if(event.target.id === "ramCap16Btn"){
            allRAMCapBtn.forEach((deact) => {
                deact.classList.remove("active")
            })
            allRAMCapBtn[1].classList.add("active")
        }

        if(event.target.id === "ramCap32Btn"){
            allRAMCapBtn.forEach((deact) => {
                deact.classList.remove("active")
            })
            allRAMCapBtn[2].classList.add("active")
        }

        if(event.target.id === "ramCap64Btn"){
            allRAMCapBtn.forEach((deact) => {
                deact.classList.remove("active")
            })
            allRAMCapBtn[3].classList.add("active")
        }

        allRAMSpeedBtn.forEach((deact) => {
            deact.classList.remove("active")
        })

        allRAMChanelBtn.forEach((deact) => {
            deact.classList.remove("active")
        })

    })

})

// taking all RAM Chanel btns
const allRAMChanelBtn = document.querySelectorAll("#ram-channel-choose .btns")

// to show form fact
const showRamSpeedSec = document.getElementById("ram-speed-choose")

allRAMChanelBtn.forEach((btn) => {

    btn.addEventListener("click" , (event) => {

        if(showRamSpeedSec.classList.contains("active")){
        
            showRamSpeedSec.classList.toggle("active")
        
            setTimeout(() => {
                showRamSpeedSec.classList.toggle("active")
            }, 100);
        } else {
            showRamSpeedSec.classList.toggle("active")
        }

        if(event.target.id === "ramSingleBtn"){
            allRAMChanelBtn.forEach((deact) => {
                deact.classList.remove("active")
            })
            allRAMChanelBtn[0].classList.add("active")
        }

        if(event.target.id === "ramDualBtn"){
            allRAMChanelBtn.forEach((deact) => {
                deact.classList.remove("active")
            })
            allRAMChanelBtn[1].classList.add("active")
        }

        allRAMSpeedBtn.forEach((deact) => {
            deact.classList.remove("active")
        })

    })

})

// taking all RAM speed btns
const allRAMSpeedBtn = document.querySelectorAll("#ram-speed-choose .btns")

allRAMSpeedBtn.forEach((btn) => {

    btn.addEventListener("click" , (event) => {

        if(event.target.id === "ramSpd3200Btn"){
            allRAMSpeedBtn.forEach((deact) => {
                deact.classList.remove("active")
            })
            allRAMSpeedBtn[0].classList.add("active")
        }

        if(event.target.id === "ramSpd3600Btn"){
            allRAMSpeedBtn.forEach((deact) => {
                deact.classList.remove("active")
            })
            allRAMSpeedBtn[1].classList.add("active")
        }

        if(event.target.id === "ramSpd5200Btn"){
            allRAMSpeedBtn.forEach((deact) => {
                deact.classList.remove("active")
            })
            allRAMSpeedBtn[2].classList.add("active")
        }

        if(event.target.id === "ramSpd6000Btn"){
            allRAMSpeedBtn.forEach((deact) => {
                deact.classList.remove("active")
            })
            allRAMSpeedBtn[3].classList.add("active")
        }

        if(event.target.id === "ramSpd6400Btn"){
            allRAMSpeedBtn.forEach((deact) => {
                deact.classList.remove("active")
            })
            allRAMSpeedBtn[4].classList.add("active")
        }

    })

})

// storage sec

// taking all storage type btns
const allStorTypeBtn = document.querySelectorAll("#storage-type-choose .btns")

// to show inter/speed
const showStorGenSec = document.getElementById("storage-gen-choose")

allStorTypeBtn.forEach((btn) => {

    btn.addEventListener("click" , (event) => {

        if(showStorGenSec.classList.contains("active")){
        
            showStorGenSec.classList.toggle("active")
        
            setTimeout(() => {
                showStorGenSec.classList.toggle("active")
            }, 100);
        } else {
            showStorGenSec.classList.toggle("active")
        }

    })

})

// taking all storage gen type btns
const allStorGenBtn = document.querySelectorAll("#storage-gen-choose .btns")

// to show space sec
const showStorSpaceSec = document.getElementById("storage-capacity-choose")

allStorGenBtn.forEach((btn) => {

    btn.addEventListener("click" , (event) => {

        if(showStorSpaceSec.classList.contains("active")){
        
            showStorSpaceSec.classList.toggle("active")
        
            setTimeout(() => {
                showStorSpaceSec.classList.toggle("active")
            }, 100);
        } else {
            showStorSpaceSec.classList.toggle("active")
        }

    })

})



// taking intel  core suffix btns btns
const allintelSuffixBtn = document.querySelectorAll("#suffix-choose .btns")


allintelSuffixBtn.forEach((btn) => {

    btn.addEventListener("click" , (event) => {

        if(event.target.id === "ksuffixBtn"){
            allintelSuffixBtn.forEach((deact) => {
                deact.classList.remove("active")
                 allintelSuffixBtn[0].classList.add("active")
            })
        }

        if(event.target.id === "fsuffixBtn"){
            allintelSuffixBtn.forEach((deact) => {
                deact.classList.remove("active")
                 allintelSuffixBtn[1].classList.add("active")
            })
        }

        if(event.target.id === "kfsuffixBtn"){
            allintelSuffixBtn.forEach((deact) => {
                deact.classList.remove("active")
                 allintelSuffixBtn[2].classList.add("active")
            })
        }

        if(event.target.id === "kssuffixBtn"){
            allintelSuffixBtn.forEach((deact) => {
                deact.classList.remove("active")
                 allintelSuffixBtn[3].classList.add("active")
            })
        }

        if(event.target.id === "tsuffixBtn"){
            allintelSuffixBtn.forEach((deact) => {
                deact.classList.remove("active")
                 allintelSuffixBtn[4].classList.add("active")
            })
        }

        if(event.target.id === "nosuffixBtn"){
            allintelSuffixBtn.forEach((deact) => {
                deact.classList.remove("active")
                 allintelSuffixBtn[5].classList.add("active")
            })
        }

    })

})

// taking intel ultra  suffix btns btns
const allintelultraSuffixBtn = document.querySelectorAll("#ultra-suffix-choose .btns")


allintelultraSuffixBtn.forEach((btn) => {

    btn.addEventListener("click" , (event) => {

        if(event.target.id === "uksuffixBtn"){
            allintelultraSuffixBtn.forEach((deact) => {
                deact.classList.remove("active")
                 allintelultraSuffixBtn[0].classList.add("active")
            })
        }

        if(event.target.id === "ufsuffixBtn"){
            allintelultraSuffixBtn.forEach((deact) => {
                deact.classList.remove("active")
                 allintelultraSuffixBtn[1].classList.add("active")
            })
        }

        if(event.target.id === "ukfsuffixBtn"){
            allintelultraSuffixBtn.forEach((deact) => {
                deact.classList.remove("active")
                 allintelultraSuffixBtn[2].classList.add("active")
            })
        }

        if(event.target.id === "unosuffixBtn"){
            allintelultraSuffixBtn.forEach((deact) => {
                deact.classList.remove("active")
                 allintelultraSuffixBtn[3].classList.add("active")
            })
        }

    })

})

// taking gpu vram btns
const allNviVramBtn = document.querySelectorAll("#nvidia-Vram-choose .btns")


allNviVramBtn.forEach((btn) => {

    btn.addEventListener("click" , (event) => {

        if(event.target.id === "nvidiaVram4Btn"){
            allNviVramBtn.forEach((deact) => {
                deact.classList.remove("active")
                 allNviVramBtn[0].classList.add("active")
            })
        }

        if(event.target.id === "nvidiaVram6Btn"){
            allNviVramBtn.forEach((deact) => {
                deact.classList.remove("active")
                 allNviVramBtn[1].classList.add("active")
            })
        }

        if(event.target.id === "nvidiaVram8Btn"){
            allNviVramBtn.forEach((deact) => {
                deact.classList.remove("active")
                 allNviVramBtn[2].classList.add("active")
            })
        }

        if(event.target.id === "nvidiaVram12Btn"){
            allNviVramBtn.forEach((deact) => {
                deact.classList.remove("active")
                 allNviVramBtn[3].classList.add("active")
            })
        }

        if(event.target.id === "nvidiaVram16Btn"){
            allNviVramBtn.forEach((deact) => {
                deact.classList.remove("active")
                 allNviVramBtn[4].classList.add("active")
            })
        }

        if(event.target.id === "nvidiaVram24Btn"){
            allNviVramBtn.forEach((deact) => {
                deact.classList.remove("active")
                 allNviVramBtn[5].classList.add("active")
            })
        }

        if(event.target.id === "nvidiaVram32Btn"){
            allNviVramBtn.forEach((deact) => {
                deact.classList.remove("active")
                 allNviVramBtn[6].classList.add("active")
            })
        }

    })

})

// taking mother storage choose btns
const allMothStorBtn = document.querySelectorAll("#moth-SSD-choose .btns")


allMothStorBtn.forEach((btn) => {

    btn.addEventListener("click" , (event) => {

        if(event.target.id === "mothSATABtn"){
            allMothStorBtn.forEach((deact) => {
                deact.classList.remove("active")
                allMothStorBtn[0].classList.add("active")
            })
        }

        if(event.target.id === "mothNVMEBtn"){
            allMothStorBtn.forEach((deact) => {
                deact.classList.remove("active")
                allMothStorBtn[1].classList.add("active")
            })
        }

    })

})