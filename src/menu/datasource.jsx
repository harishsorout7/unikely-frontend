const datasource = {
  id: 'group-datasource',
  title: 'Data Source',
  type: 'group',
  icon: 'IconDotsVertical',
  children: [
    {
      id: 'datasource',
      title: 'Data Source',
      type: 'collapse',
      icon: 'IconDatabase',
      children: [
        {
          id: 'new-datasource',
          title: 'New Data Source',
          type: 'item',
          url: '/datasource'
        },
        {
          id: 'datasource-list',
          title: 'Data Source List',
          type: 'item',
          url: '/datasource/list'
        }
      ]
    }
  ]
};

export default datasource;
