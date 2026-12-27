import unittest
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links=[]
    def handle_starttag(self, tag, attrs):
        for key,value in attrs:
            if key in ('href','src') and value:
                self.links.append(value)

class Pages(unittest.TestCase):
    def test_local_references(self):
        for page in Path('.').glob('*.html'):
            parser=Links()
            parser.feed(page.read_text())
            for link in parser.links:
                url=urlsplit(link)
                if not url.scheme and not url.netloc and url.path and not url.path.startswith('/'):
                    self.assertTrue((page.parent/url.path).exists(), f'{page}: {link}')

    def test_search_and_demo_forms(self):
        html=Path('index.html').read_text()
        self.assertIn('id="restaurant-search"',html)
        self.assertIn('id="demo-signup"',html)
        self.assertIn('id="demo-contact"',Path('contact.html').read_text())
