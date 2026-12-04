# How to contribute

This website is for everyones feelings about AI, wether they are good or bad, wether you
program or paint. You can say "I love AI and use it for everything." This isn't "hateAI.com"!

## Step 1: Fork the repo

I am assuming you know how to fork a repo.

## Step 2: add your file

Make a file in the `accounts` folder. Name the file `YOUR_NAME.html`, and replace `YOUR_NAME` with
your real name, or your GitHub username with **no spaces**. In the file, past this for it's contents:

```html
<!DOCTYPE html>
<html>
    <head>
        <title>AI - YOUR_NAME</title>

        <link type="text/css" rel="stylesheet" href="../stylesheet.css"/>
        <link rel="icon" href="../images/favicon.svg">
    </head>

    <body>
        <div class="website-container">

            <a class="home" href="../index.html"><img src="../images/home.svg"></a>
            <img src="../images/corner.svg" class="circuit top-right">
            <img src="../images/corner.svg" class="circuit bottom-left">

            <div class="main">
                <h1>An account from YOUR_NAME</h1>

                <p>
                    This is what I think about AI.
                </p>
            </div>
        </div>
    </body>
</html>
```

Again, replace `YOUR_NAME`, and also replace 

```html
<p>
    This is what I think about AI.
</p>
```

# OR

You can rename TEMPLATE.html and change the code in it.

with what you think about AI. **Do not** change the CSS or JavaScript. You can do whatever funky stuff with HTML that you
want, to an extent.

## Step 3: add your file to the list

In `code.js`, there is a map. At the making of this tutorial, it looked like this

```js
const files = new Map([
    ["legospider15", "legospider15.html"],
])
```

change it so it looks like this

```js
const files = new Map([
    ["legospider15", "legospider15.html"],
    ["YOUR NAME", "YOUR_NAME.html"],
])
```

YOUR NAME is your real name or GitHub username, spaces are allowed. YOUR_NAME.html is the name of 
your file.

## Step 4: make a PR

Again, I am going to assume you know how to make a PR. Make sure "allow edits by maintainers" is enabled.
