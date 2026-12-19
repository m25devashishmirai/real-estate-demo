# Aurelia Estates

A premium real estate website demonstration for showcasing digital services to prospective agencies. It uses a fictional Dubai property catalogue and is not affiliated with an actual brokerage.

## Features
- Responsive luxury real estate landing page
- Property filters, price sorting and listing details
- Natural-language matching over six sample properties
- Local saved-property shortlist
- Demo viewing enquiries and a local enquiry inbox

## Run locally

No dependencies or build step are required.

```bash
git clone https://github.com/m25devashishmirai/real-estate-demo.git
cd real-estate-demo
python3 -m http.server 8000
```

Open http://localhost:8000 in your browser.

## Technology
HTML, CSS, vanilla JavaScript, localStorage and illustrative Unsplash photography.

## Demo limitations
The smart concierge is a deterministic local inventory matcher, not a live LLM. Listings and pricing are fictional; photographs are illustrative. Enquiries never leave the browser. A production version would require verified listing data, a secure backend, an AI API integration and a real CRM/booking workflow.

## Author
Devashish
