import { Page, Locator } from '@playwright/test';

export class IFramePage {
  readonly page: Page;
  readonly frame: ReturnType<Page['frameLocator']>;
  readonly editor: Locator;

  constructor(page: Page) {
    this.page = page;

    this.frame = page.frameLocator('#mce_0_ifr');

    this.editor = this.frame.locator('#tinymce');
  }

  async navigate() {
    await this.page.goto('/iframe');
  }

  async getEditorText() {
    return await this.editor.innerText();
  }

  async clearEditor() {
    await this.editor.clear();
  }

  async enterText(text: string) {
    await this.editor.fill(text);
  }
}