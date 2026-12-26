import Page, { PageTitle } from '../components/Page.jsx';
import { Button } from '../components/ui.jsx';

export default function NotFound() {
  return (
    <Page className="section not-found" title="Page not found | Y2Kenn">
      <div className="wrap">
        <img src="/art/fox-bow.svg" alt="" width="482" height="453" />
        <PageTitle>Nothing here.</PageTitle>
        <p>The fox checked. This page doesn’t exist or has moved.</p>
        <Button to="/">Back to the homepage</Button>
      </div>
    </Page>
  );
}
