document.addEventListener('DOMContentLoaded', () => {                       // DOMContentLoaded is a JS event fired when the HTML is fully loaded and parsed, letting scripts run immediately without waiting for images or other resources to finish loading.
    const numStars = 10;                                                    //Declares a constant variable named numStars set to 10 that cannot be reassigned & Defines how many star elements will be created dynamically.
    const starsContainer = document.createDocumentFragment();               //Creates a invisible container (fragment) to hold DOM nodes temporarily. | Using a DocumentFragment allows you to append all stars at once, improving performance.

    for (let i = 0; i < numStars; i++) {                    //Creates a loop to generate 10 stars |  "i" is called a loop counter variable
        const star = document.createElement('div');         //Creates a new <div> element, stores it in the variable star, representing one star.
        star.classList.add('star');                         // (Basically adds CSS w/out addding css) Adds the CSS class 'star' to the div using classList.add(), enabling CSS styling for the star element.
        star.style.left = `${Math.random() * 100}vw`;       // Sets the star’s inline CSS left property to a random value in viewport width units (vw), positioning the star randomly across the screen horizontally.
        star.style.animationDuration = `${Math.random() * 40 + 10}s`; //Sets a random animation-duration between 10 and 50 seconds (in seconds) to make each star fall at a different speed for a natural effect.
        star.style.animationDelay = `${Math.random() * 15}s`;   //Sets a random animation-delay between 0 and 15 seconds, so stars start falling at different times.
        starsContainer.appendChild(star);                       //Adds the star div to the DocumentFragment to batch-insert all stars into the DOM to not slow down performance.
    }

    document.body.appendChild(starsContainer);                   //Appends the DocumentFragment with all stars to the <body>, efficiently adding them to the DOM and triggering their CSS animations.
});

//math.random 0 to 1 w/decimals. 

//sequence of events is how it needs to be seen from a 
//programming perpective