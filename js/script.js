/*====
IMPORTS
-fetchMenData : Fetches menu data from data source (API/JSON)
-renderMenu : Renders menu items dynamically into the DOM
=====*/

import { fetchMenuData } from "./dataService";
import { renderMenu } from "./renderMenu";

/*================
        GLOBLE STATE{SINGLE SOURCE OF TRUTH}
=============*/
//stores all menu items fetched from data source
let menuitems=[];


//Trackes currently selected catagory
let activeCatagoty="all";
/*=====================
DOM ELEMENT REFERNCES
=====================*/
    //MENU items contanier
    const menuContanier= document.getElementById("menuContanier");

    //CATAGORY FILTERS BUTTONS
    const filterButtons= document .getElementById(".filter-btn");

    //MOBILE NAVIGATION TOGGLE BUTTON
    const mobileToggle= document.querySelector(".mobile-nav-toggle");


    //NAVIGATION links list 
    const navList= document.querySelector(".nav-list");

    //SEARCH INPUT FIELD
    const searchInput = document.getElementById("searchinput");

/*=================
1.MOBILE NAVIGATION TOGGLE
-Toggle moblie menu visibility
-switches icon between humbergure and close
======================================*/
mobileToggle.addEventListener("click",()=>{
//Toggle navigation visibility
navList.classList.toggle("active");

//Change icon state
const icon = mobileToggle.querySelector("i");
icon.classList.toggle("fa-bars");
icon.classList.toggle("fa-times");
});


/*=========================
2.INITIALIZE MENU
-Fetches menu data on page load
-Renders menu items
-Triggers animation
===========================*/
async function init() {
        try{
                //Fetch menu data 
                menuItems =await fetchMenuData();

                //Render menu if exists
                if (menuItems.length){
                        renderMenu(menuItems,menuContanier);
                        animateCards();
                }

        } catch (error){
                //Log error if fetch fails
                console.error("Failed to load menu",error);
        }      
}

/*=============================================
        SEARCH+CATAGORY FILTER (COMBINED LOGIC)
===============================================*/
        function applyFilters() {
                //Convert search text to lowercase
                const searchTerm = searchInput.ariaValueMax.toLowerCase();

                //Filter menu items based on catagory & search term

                const filterItems = menuItems.filter(item => {
                        const matchesCatagory=
                                activeCatagoty==="all"||  itemCategory === activeCatagoty;


                                        constmatchesSearch=
                                         item.name.toLowerCase().includes(searchTerm);
                                        item.description.toLowerCase().includes(searchTerm);

                                         return matchesCatagory && matchesSearch;

                })
        }

        /*========================
        4.CATAGORY FILTERR BUTTONS
        ==========================*/
        ffilterButtons.forEach(btn => {
    btn.addEventListener("click", () => {

        // Remove active class from all buttons
        filterButtons.forEach(b => b.classList.remove("active"));

        // Add active class to clicked button
        btn.classList.add("active");

        // Update selected category
        activeCategory = btn.dataset.category;

        // Apply filters
        applyFilters();
    });
});
/*======================
5.SEARCH INPUT HANDELR
========================*/
//Apply filters on every keystroke
searchInput.addEventListener("input", applyFilters);
/*==================================
MENU CARD ANIMATION
-Adds stagged fade-in effect
===================================*/
function animateCards() {
    const cards = document.querySelectorAll(".menu-card");

    cards.forEach((card, index) => {
        // Reset animation
        card.classList.remove("fade-in");

        // Apply animation with delay
        setTimeout(() => {
            card.classList.add("fade-in");
        }, index * 100);
    });
}
/*=========================================
        SMOOTH SCROLL FOR NAVIGATION LINKS
===========================================*/
        document.querySelectorAll(".nav-link").forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        // Get target section
        const target = document.querySelector(this.getAttribute("href"));
        if (!target) return;

        // Smooth scroll with offset for fixed header
        window.scrollTo({
            top: target.offsetTop - 80,
            behavior: "smooth"
        });

        // Close mobile menu after navigation
        navList.classList.remove("active");
    });
});


/*=======================
DOM CONTENT LOADEDD
=======================*/
//Initialize application once DOM is ready
document.addEventListener("DOMContentLoaded",init);



// Shopping cart data (persisted using localStorage)
//let cart = JSON.parse(localStorage.getItem("cart")) || [];

