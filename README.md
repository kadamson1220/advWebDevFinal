# Keurig Coffee Makers

This is a responsive, one-page coffee maker shopping site built for a class project. It uses the MVC and view injection pattern from the class examples: the page is selected from the URL hash and inserted into `#app`. The product catalog is stored in `src/products.json`; the cart is saved in browser local storage.

## Why I made it

I made this site to practice connecting a familiar shopping experience to Firebase Authentication. Shoppers can browse coffee makers and use a saved cart, while account sign-in and account creation are handled with Firebase.

The site includes a responsive navigation, promotional banners, a coffee maker collection with ten products, product prices and Buy Now buttons, a cart with item count, quantity controls, remove-item and remove-all controls, and login/account creation forms. Firebase Authentication uses email and password. The header account control changes to Log out when a user is signed in.

## Run the site

1. Create a Firebase project and register a Web app in Project settings.
2. In Firebase Authentication, enable the Email/Password sign-in provider.

The authentication forms need your Firebase settings to sign in or create an account. The cart works locally without Firebase.

## Project URL

GitHub:https://github.com/kadamson1220/advWebDevFinal
Web4: https://in-info-web4.luddy.indianapolis.iu.edu/~kaadamso/newm315AdvWebDev/Final/#cart
go
