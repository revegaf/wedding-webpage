# wedding-webpage
This webpage will be used as my wedding invitation. The goal of this project is to make a fully interactive page where the user will input their email and it will be automatically added to a database. This database will have information about each of the guests, their roles in the wedding, food requirements, and whether they will have a plus one or children to account for. Then a Python script will send automated emails with info about the wedding (which will also be posted on the page) to each one of he registered emails. 

The current layout of the repository is expected to change once all files are working. At the moment, given that we want the files to be able to switch between spanish and english without the necessity of JavaScript, there is a separate folder for each of the posts. The pages that require data collection will be made only once, so these will need to switch between languages through JavaScript unless we find a different solution. 

repository-root\
|\
|- assets\
|   |- css\
|   |   |\
|   |   |- fontawesome-all-min.css\
|   |   |- main.css\
|   |   |- noscript.css\
|   |\
|   |- js\
|   |   |\
|   |   |- breakpoints.min.js\
|   |   |- browser.min.js\
|   |   |- jquery.min.js\
|   |   |- jquery.scrollex.min.js\
|   |   |- jquery.scrolly.min.js\
|   |   |- language.js\
|   |   |- main.js\
|   |   |- util.js\
|   |\
|   |- sass\
|   |   |- base\
|   |   |   |\
|   |   |   |- _page.scss\
|   |   |   |- _reset.scss\
|   |   |   |- _typography.scss\
|   |   |\
|   |   |- components\
|   |   |   |- _actions.scss\
|   |   |   |- _box.scss\
|   |   |   |- _button.scss\
|   |   |   |- _form.scss\
|   |   |   |- _icon.scss\
|   |   |   |- _icons.scss\
|   |   |   |- _image.scss\
|   |   |   |- _list.scss\
|   |   |   |- _pagination.scss\
|   |   |   |- _row.scss\
|   |   |   |- _section.scss\
|   |   |   |- _table.scss\
|   |   |\
|   |   |- layout\
|   |   |   |- _footer.scss\
|   |   |   |- _header.scss\
|   |   |   |- _intro.scss\
|   |   |   |- _main.scss\
|   |   |   |- _nav.scss\
|   |   |   |- _navPanel.scss\
|   |   |   |- _wrapper.scss\
|   |   |\
|   |   |- libs\
|   |   |   |\
|   |   |   |- _breakpoints.scss\
|   |   |   |- _fixed-grid.scss\
|   |   |   |- _functions.scss\
|   |   |   |- _html-grid.scss\
|   |   |   |- _mixins.scss\
|   |   |   |- _vars.scss\
|   |   |   |- _vendor.scss\
|   |   |\
|   |   |- main.scss\
|   |   |- noscript.scss\
|   |\
|   |- webfonts\
|   |   |- fa-brands-400.eot\
|   |   |- fa-brands-400.svg\
|   |   |- fa-brands-400.ttf\
|   |   |- fa-brands-400.woff\
|   |   |- fa-brands-400.woff2\
|   |   |- fa-regular-400.eot\
|   |   |- fa-regular-400.svg\
|   |   |- fa-regular-400.ttf\
|   |   |- fa-regular-400.woff\
|   |   |- fa-regular-400.woff2\
|   |   |- fa-solid-900.eot\
|   |   |- fa-solid-900.svg\
|   |   |- fa-solid-900.ttf\
|   |   |- fa-solid-900.woff\
|   |   |- fa-solid-900.woff2\
|\
|- data-collection\
|   |- food_reqs.html\
|   |- RSVP.html\
|\
|- english\
|   |- elements.html\
|   |- generic.html\
|   |- index.html\
|   |- invitation.html\
|\
|- spanish\
|   |- elements.html\
|   |- generic.html\
|   |- index.html\
|   |- invitation.html\
|- DISCLAIMER.txt\
|- LICENSE.txt\
|- README.txt