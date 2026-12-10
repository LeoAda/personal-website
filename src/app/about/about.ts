import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-about',
  imports: [NgOptimizedImage],
  template: `
    <h1 class="text-3xl font-semibold text-gray-900">
      Welcome to Léo Arnoult De Almeida's personal website
    </h1>
    <hr class="my-4 border-gray-300" />
    <p class="text-gray-700">
      I'm Léo Arnoult De Almeida, a french data/ai engineer. This website showcases my projects,
      experience, and education in the field of data and artificial intelligence. I also like to
      talk about my homelab.
    </p>
    <p class="mt-4 flex items-center gap-2 text-gray-700">
      You can find me on
      <a
        href="https://www.linkedin.com/in/leo-ada"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex rounded focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <img ngSrc="logo/linkedin.svg" alt="LinkedIn" width="24" height="24" />
        <span class="sr-only">(opens in a new tab)</span>
      </a>
      and
      <a
        href="https://github.com/LeoAda"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex rounded focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <img ngSrc="logo/github.svg" alt="GitHub" width="24" height="24" />
        <span class="sr-only">(opens in a new tab)</span>
      </a>
    </p>
  `,
})
export class About {}
