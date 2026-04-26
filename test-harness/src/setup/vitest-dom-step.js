// Ensures SVG namespaces behave consistently in jsdom
import { JSDOM } from "jsdom";

const dom = new JSDOM("<!DOCTYPE html><html><body></body></html>", {
  contentType: "text/html",
  pretendToBeVisual: true
});

global.window = dom.window;
global.document = dom.window.document;
global.SVGElement = dom.window.SVGElement;
global.HTMLElement = dom.window.HTMLElement;
