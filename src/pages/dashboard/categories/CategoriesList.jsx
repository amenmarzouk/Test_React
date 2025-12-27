import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { CategoryListView } from 'src/sections/categories/view/category-list-view';

// ----------------------------------------------------------------------

const metadata = { title: `categories list | Dashboard - ${CONFIG.appName}` };

export default function CategoriesList() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <CategoryListView />
    </>
  );
}
