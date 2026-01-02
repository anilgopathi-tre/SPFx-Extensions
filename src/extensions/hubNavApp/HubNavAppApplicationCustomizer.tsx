
import * as React from 'react';
import * as ReactDom from 'react-dom';
import { getTopNav } from './helpers/NavApi';
import { GlobalHubNavigation } from './components/GlobalHubNav';
import { BaseApplicationCustomizer, PlaceholderContent,PlaceholderName } from '@microsoft/sp-application-base';
//import { BaseApplicationCustomizer } from '@microsoft/sp-application-base';

/**
 * If your command set uses the ClientSideComponentProperties JSON input,
 * it will be deserialized into the BaseExtension.properties object.
 * You can define an interface to describe it.
 */
export interface IHubNavAppApplicationCustomizerProperties {
  // This is an example; replace with your own property
  hubSiteUrl?: string;
}

/** A Custom Action which can be run during execution of a Client Side Application */
export default class HubNavAppApplicationCustomizer
  extends BaseApplicationCustomizer<IHubNavAppApplicationCustomizerProperties> {
  private container: HTMLElement | null = null;
  private _topplaceholder : PlaceholderContent | undefined;

  public async onInit(): Promise<void> {
    console.log("Anil -->HubNavAppApplicationCustomizer onInit called");
    const hubSiteUrl = this.properties.hubSiteUrl;
    console.log("Anil --> Hub Site URL from properties: ", hubSiteUrl);

    this.context.placeholderProvider.changedEvent.add(this, this.fetchAndRenderNav);
  //   document.body.classList.add('ghn-enabled');

  //   this.container = document.createElement('div');
  //   document.body.prepend(this.container);

  //   const hubUrl = this.properties.hubSiteUrl || this.context.pageContext.site.absoluteUrl;

    
  //   const nodes = await getTopNav(hubUrl, this.context);

  //  nodes.forEach(n => {
  //    console.log(`Anil --> Nav Node: ${n.Title} (${n.Url})`);
  //  });

    // ReactDom.render(
    //   <GlobalHubNavigation
    //     nodes={nodes}
    //     currentUrl={this.context.pageContext.web.absoluteUrl}
    //   />,
    //   this.container
    // );

    return Promise.resolve();
  }

  private async fetchAndRenderNav(): Promise<void> {
    
    if (!this._topplaceholder) {
      this._topplaceholder = this.context.placeholderProvider.tryCreateContent(
        PlaceholderName.Top,
        { onDispose: this.onDispose }
      );  

      if (!this._topplaceholder) {
        console.error("Anil --> The expected placeholder (Top) was not found.");
        return;
      }

      this.container = document.createElement('div');
      this._topplaceholder.domElement!.appendChild(this.container);
      document.body.classList.add('ghn-enabled'); 
    }   

    
    const hubUrl = this.properties.hubSiteUrl || this.context.pageContext.site.absoluteUrl;
    const nodes = await getTopNav(hubUrl, this.context);

    ReactDom.render(
      <GlobalHubNavigation
        nodes={nodes}
        currentUrl={this.context.pageContext.web.absoluteUrl}
      />,
      this.container
    );
  }

  public onDispose(): void {
    if (this.container) {
      ReactDom.unmountComponentAtNode(this.container);
      this.container.remove();
      this.container = null;
    }
    document.body.classList.remove('ghn-enabled');
  } 
}
