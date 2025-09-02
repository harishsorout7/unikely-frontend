const setting = {
  id: 'group-setting',
  title: 'Settings',
  icon: 'IconSettings',
  type: 'group',
  children: [
    {
      id: 'setting',
      title: 'Settings',
      type: 'item',
      url: '/setting',
      icon: 'IconSettings'
    },
    {
      id: 'support',
      title: 'Support',
      type: 'item',
      url: '/support',
      icon: 'IconHelpTriangle'
    }
  ]
};

export default setting;
