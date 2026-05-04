# READY4GERMANY
#### Video Demo: https://youtu.be/dTWv9isFBO4
#### Description:
## What is Ready4Germany?

Ready4Germany is a web application built with Python, Flask, HTML, CSS, and JavaScript, developed as the final project for Harvard University’s CS50x course. The idea came from a very personal situation I’m currently going through. I’m a Brazilian student living in São Paulo, Brazil. Last year, I took the Abitur (German high school diploma) at my German school in São Paulo to apply to universities in Germany. During that year of preparation, I realized that there was no tool that brought together in one place all the information an international student needs: cost of living, currency conversion, budget planning, information about universities, and housing resources. So, I created one.


The goal of Ready4Germany is simple: to make the process of planning a move to Germany less complicated and more organized for international students, especially those from Brazil and other non-European countries. Every feature of this app was designed with a real need in mind ,a need that I myself felt during my own research process. In addition, I also want to offer the website I developed to my classmates who are going through the same situation as I am.

## Features

### 🏠 Home Page
The home page introduces the app and its purpose. It includes a brief personal story about why I built Ready4Germany, making it clear that this is not just a technical project, but a tool born from a real-life situation. The page also displays four feature cards that guide the user to each section of the app.

### 💶 Cost of Living
This page compares the monthly living costs across four major German cities: Munich, Berlin, Hamburg, and Frankfurt. I decided to choose just these four cities because they are the most common destinations for international students, since they are larger and offer plenty of options. Each city card displays a breakdown of estimated monthly expenses including rent, food, transport, utilities, and entertainment, as well as a monthly total. The data is based on widely referenced cost-of-living averages for students in Germany. Munich is highlighted as the most expensive city, while Berlin is flagged as the most affordable,which is useful information for students deciding where to study.

### 💱 Currency Converter
The currency converter allows users to convert Brazilian Reais (BRL) to Euros (EUR) using real-time exchange rates fetched from the ExchangeRate API. This was one of the most important features to build, because understanding how much money you actually need in your home currency is essential when planning an international move. The converter works both ways, users can type in BRL and get EUR, or type in EUR and get BRL. It also includes quick conversion buttons for common amounts like R$500, R$1.000, R$5.000, and R$10.000.

### 📊 Budget Planner
The budget planner is the most interactive feature of the app. Users select a city and are presented with sliders for each expense category such as: rent, food, transport, utilities, and entertainment. As they adjust the sliders, the monthly total updates instantly in both EUR and BRL, using the real-time exchange rate. A color-coded tip at the bottom gives feedback on whether the budget is reasonable, high, or very expensive. This feature helps students simulate different financial scenarios before committing to a city or lifestyle.

### 🎓 Universities
This page lists major German universities organized by the courses BWL (Business Administration), VWL (Economics), and Chemical Engineering, the three programs I am personally applying to. Each university card shows the application deadline, language of instruction, approximate tuition per semester, and a direct link to the university's official website. Users can filter universities by course using the filter buttons at the top of the page. The universities included are TU Munich (TUM), LMU Munich, Humboldt University Berlin, Goethe University Frankfurt, KIT Karlsruhe, University of Mannheim, Freie Universität Berlin, and University of Frankfurt.

### 🏠 Housing
The housing page provides a curated list of the best websites to find accommodation in Germany as an international student. Each card describes the platform, its strengths, and who it is best suited for. Platforms include WG-Gesucht, ImmobilienScout24, Immowelt, Studenten-WG, HousingAnywhere, and Spotahome. The page also includes a Pro Tips section with practical advice such as starting the search 3-4 months in advance and checking university Studentenwerk options.

## File Structure

- **app.py** — The main Flask application file. It defines all routes and passes data to the templates. The cities dictionary contains the cost-of-living data for Munich, Berlin, Hamburg, and Frankfurt.
- **templates/layout.html** — The base HTML template that all other pages extend. Contains the navbar and footer.
- **templates/index.html** — The home page template.
- **templates/converter.html** — The currency converter page.
- **templates/cost.html** — The cost of living comparison page.
- **templates/budget.html** — The interactive budget planner page.
- **templates/universities.html** — The universities listing page with filter functionality.
- **templates/housing.html** — The housing resources page.
- **static/styles.css** — All CSS styling for the application. The design uses a dark navy and gold color palette inspired by the German flag.
- **static/script.js** — All JavaScript functionality including the currency converter logic, budget planner sliders, and university filter system.
- **requirements.txt** — Lists the Python dependencies needed to run the application.

## Design Decisions

One of the most important design decisions was to keep the scope focused. Rather than trying to cover all possible German universities or all possible degrees, I focused specifically on the cities and courses most relevant to my own application process. This made the project more authentic and the data more accurate.

I chose Flask as the framework because it was the one taught in CS50, and I was already comfortable with it from the Finance problem set. The decision to store city data directly in app.py as a Python dictionary, rather than in a SQL database, was intentional, the data is static and does not change based on user input, so a database would have added unnecessary complexity.

For the design, I chose a dark navy and gold color scheme inspired by the German flag colors. I wanted the app to feel professional and trustworthy, not like a student project. The use of cards, rounded corners, hover effects, and subtle shadows was inspired by modern web design principles.

The real-time currency conversion was a deliberate choice over hardcoded exchange rates. Since the BRL/EUR rate fluctuates daily, using a live API makes the tool genuinely useful rather than just a demo.

## Personal Note

Ready4Germany is more than a CS50 final project. It is the tool I wish I had when I started planning my move to Germany. I hope it helps other international students navigate this exciting and sometimes overwhelming process with a little more clarity and confidence.

*Built with ❤️ by Maria Luisa — CS50x 2026*
