export const optionGroups = [
    {
      label: 'Insurance',
      options: [
        { value: 'insurance', label: 'Insurance', isParent: true, children: ['statefarm', 'geico', 'progressive'] },
        { value: 'statefarm', label: 'StateFarm', parent: 'insurance' },
        { value: 'geico', label: 'Geico', parent: 'insurance' },
        { value: 'progressive', label: 'Progressive', parent: 'insurance' }
      ]
    },
    {
      label: 'Speciality',
      options: [
        { value: 'speciality', label: 'Speciality', isParent: true, children: ['body', 'paint', 'glass'] },
        { value: 'body', label: 'Body', parent: 'speciality' },
        { value: 'paint', label: 'Paint', parent: 'speciality' },
        { value: 'glass', label: 'Glass', parent: 'speciality' }
      ]
    },
    {
      label: 'Custom',
      options: [
        { value: 'custom', label: 'Custom', isParent: true, children: ['fastlane'] },
        { value: 'fastlane', label: 'Fast Lane', parent: 'custom' }
      ]
    }
  ];

  export const customStyles = {
    control: (base) => ({
      ...base,
      minHeight: '42px',
      borderColor: '#d1d5db',
      '&:hover': {
        borderColor: '#9ca3af'
      }
    }),
    option: (base, state) => ({
      ...base,
      paddingLeft: state.data.isParent ? '12px' : '32px',
      fontWeight: state.data.isParent ? '600' : '400',
      backgroundColor: state.data.isParent
        ? '#f3f4f6'
        : state.isFocused
        ? '#f9fafb'
        : 'white',
      color: '#374151',
      cursor: 'pointer',
      '&:hover': {
        backgroundColor: state.data.isParent ? '#e5e7eb' : '#f9fafb'
      }
    }),
    multiValue: (base) => ({
      ...base,
      backgroundColor: '#dbeafe',
      borderRadius: '9999px'
    }),
    multiValueLabel: (base) => ({
      ...base,
      color: '#1e40af',
      fontSize: '0.875rem'
    }),
    multiValueRemove: (base) => ({
      ...base,
      color: '#1e40af',
      ':hover': {
        backgroundColor: '#bfdbfe',
        color: '#1e3a8a'
      }
    })
  };