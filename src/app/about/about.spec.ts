import { TestBed } from '@angular/core/testing';
import { About } from './about';

describe('About', () => {
  it('renders the heading and both profile links', async () => {
    const fixture = TestBed.createComponent(About);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('h1')?.textContent).toContain('personal website');
    const links = [...element.querySelectorAll('a')].map((a) => a.getAttribute('href'));
    expect(links).toEqual(['https://www.linkedin.com/in/leo-ada', 'https://github.com/LeoAda']);
  });
});
