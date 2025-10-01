# About

This module introduces the essentials of React Router, a powerful library used for adding navigation functionality within React Applications

Learning how to install React Router, use link components for navigation, handle client-side routing, and implement dynamic routes

Learning how to manage redirects using programmatic navigation, making the user experience in your single page applications more like multi page applications

Each topic is designed to build on your existing knowledge of React components , controlled forms and passing props

# The limitations of single-page applications

While single-page applications (SPAs) offer several improvements over traditional multi-page, server-side-rendered applications, they also present unique challenges due to their single-page nature.

Here are some examples:

- In SPAs, the entire application operates under a single URL. This means you cannot directly bookmark internal pages or states of the application. You can bookmark the main page, but navigating back to a specific internal state would require additional steps each time.
  <br>
- Similarly, sharing specific parts of the application with others can be challenging because the **entire SPA resides under one URL**. To direct someone to a particular section, you would need to provide instructions on navigating there from the main page.
  <br>
- Traditional anchor tags are ineffective for navigating between different sections within the SPA, as all navigation would need to handle changing states rather than switching pages.

To overcome these limitations, React developers often use third-party libraries designed to enable SPA navigation that **mimics** the behavior of multi-page websites.

# What is React Router?

React Router is both a framework and a library for React. It allows developers to pick which path they want to take. We’ll be using the React Router as a library.

The React Router Library enables **client-side routing** in React applications. With React Router, users can experience all of the benefits of a SPA, along with the expected navigational aspects of traditional websites.

React Router allows SPAs to mimic the functionality of multi-page websites. It accomplishes this through **conditional rendering**.

With React Router , the URL controls the State

Some key features of React Router include:

- Navigation: Enables easy navigation between different parts of your app, similar to browsing through pages on a conventional website.

- Dynamic Content Loading: Displays content based on the URL without needing to reload the entire page, keeping your app fast and responsive.

- Route parameters: Utilizes specific segments of the URL to display content.

- Programmatic navigation: Provides ways to change views programmatically, ideal for actions like redirecting a user after submitting a form.

📚 Client-side routing is a technique used in web development where navigation within an app is handled by JavaScript. Rather than making additional requests to the server every time a user navigates to a new page, information is conditionally rendered based on the URL.

## Setting up React Router

**BrowserRouter** is a component in React Router that enables navigation. It allows your app to update the URL and display different pages without reloading the whole page.

wrap the App component with BrowserRouter

💡 By wrapping BrowserRouter around the App component, it ensures that routing functionality is available within the App component tree.

## Understanding the Link component

React Router provides a Link component designed specifically for SPAs. It behaves much like the HTML a tag. The Link component allows users to change the path of the browser URL with a click, just like traditional web links.

The Link component differs from a traditional a tag, in that it accepts a to prop instead of an href. The to prop is used to specify the navigation target. This prop can be **a string representing the path or an object** if additional information is required.

## Implementing the Link component

After adding the Link components, test out the navigation in your browser. Clicking on the links should change the URL path in the browser, but not the content displayed in your app yet.

Although we are able to navigate between different locations in our app, we have yet to define what should be rendered at each of these locations. For that, we’ll need to make use of React Router’s Routes component.

🚀 You may want to check out React Router’s NavLink component on your own as well. When your browser is on a route that matches the link specified in the NavLink component, an active class will be added to the element. This can be useful for styling your navigation bar to indicate the current page.

## Implementing client-side routing with React Router

With our navigation bar in place, we can now define the content that should be rendered at each location in our app with some client-side routing. Through client-side routing, we can render different components based on the URL, mimicking the functionality of a traditional multi-page website within a single-page application.

To build out these routes, we use two components provided by React Router:

1. Route: Used to define individual routes within an application. Each Route specifies an **element** and **path** to render when that path is accessed
2. Routes: Acts as a container for individual Route components. When a user accesses a URL, the Routes component looks through its child Route to find the best match , rendering the corresponding UI

## Creating a default route

To set up a default route (home page), we could create a new Homepage.jsx component, but we can also define some JSX to render directly in the element prop. Let’s go with the second option to better demonstrate some of the flexibility you have in building routes.

# Route parameters in React Router

At the moment, our application has **static paths** like / or /pokemon. In this section, we’ll introduce dynamic segments to our URLs, enabling paths like /pokemon/1. To do so, we’ll make use of **route parameters, as well as a special hook for accessing route parameters** in React Router.

**Route parameters are dynamic segments of a URL**, used to store data within the URL path. In React Router, these parameters allow our applications to dynamically display content **based on the current URL**. In our app, we’ll store the \_id of a pokemon in the URL, and access this \_id to render the corresponding pokemon on its own page.

## Create dynamic links

to={`/pokemon/${currentPokemon._id}`}
need to use back ticks

## default route

path="\*"

## Defining dynamic routes

Next, we’ll create a route that matches these dynamic links.

path="/pokemon/:pokemonId"

In React Router, route parameters are defined in the path **using a : symbol**. Here, we have defined a pokemonId route parameter. When a user selects a pokemon link, the URL changes to include that pokemon’s _id_, which is captured by the pokemonId parameter.

## Accessing dynamic parameters with useParams()

The **useParams() hook** returns **an object with properties for each route parameter in the current URL**. With this hook, we can store data in the URL, and extract it for use in a component.

const { pokemonId } = useParams();
console.log('pokemonId:', pokemonId);

const singlePokemon = props.pokemon.find((poke) => (
poke.\_id === Number(pokemonId)
));
console.log('Pokemon Object:', singlePokemon)

# Understanding programmatic navigation

In web applications, users are often redirected to a different page after completing certain actions, like a form submission. React Router provides this functionality through the useNavigate() hook. With useNavigate(), we can navigate users programmatically, without traditional links.

The useNavigate() hook returns a function that can be used for programmatic navigation:

const navigate = useNavigate();
navigate('/some-path');

🧠 Route order does not matter in React Router, but it is easier to maintain your routes in a larger app if you place them in some order. Looking at the order above, we’re using this type of ordering method:

Exact match to the root path (/).
Exact match on a specific path (/pokemon).
Exact match to a specific sub-path on that specific path (/pokemon/new).
Dynamic route parameters to sub-paths on that specific path (/pokemon/:pokemonId).
A catch-all route for any other paths (\*).
We’ll generally follow an order like this as we construct routes together, but it’s good to remember that this is not a requirement.

## Programmatic redirects

const navigate = useNavigate();
