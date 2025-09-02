const datasource = {
  id: 'group-datasource',
  title: 'Data Source',
  type: 'group',
  icon: 'IconDatabase',
  children: [
    {
      id: 'datasource',
      title: 'New Data Source',
      type: 'item',
      url: '/datasource',
      icon: 'IconDatabase'
    },
    {
      id: 'datasourcelist',
      title: 'Data Source List',
      type: 'item',
      url: '/datasource-list',
      icon: 'IconList'
    }
  ]
};

export default datasource;

// const datasource = {
//   id: 'group-datasource',
//   title: 'Data Source',
//   type: 'group',
//   icon: 'IconDatabase',
//   children: [
//     {
//       id: 'datasource',
//       title: 'Data Source',
//       type: 'collapse',
//       icon: '',
//       children: [
//         {
//           id: 'new-datasource',
//           title: 'New Data Source',
//           type: 'item',
//           url: '/datasource'
//         },
//         {
//           id: 'datasource-list',
//           title: 'Data Source List',
//           type: 'item',
//           url: '/datasource-list'
//         }
//       ]
//     }
//   ]
// };

// export default datasource;
