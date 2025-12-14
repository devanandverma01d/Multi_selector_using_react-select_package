import { useState } from 'react';
import Select, { components } from 'react-select';
import { customStyles, optionGroups } from '../components/constant';

export default function VehicleScheduleForm() {
  const [formData, setFormData] = useState({
    userName: '',
    email: '',
    selectedOptions: []
  });

  

  const flatOptions = optionGroups.flatMap(group => group.options);

  const isOptionSelected = (option) => {
    return formData.selectedOptions.some(sel => sel.value === option.value);
  };

  const isParentFullySelected = (option) => {
    if (!option.isParent || !option.children) return false;
    return option.children.every(childValue =>
      formData.selectedOptions.some(sel => sel.value === childValue)
    );
  };

  const isParentPartiallySelected = (option) => {
    if (!option.isParent || !option.children) return false;
    const selectedCount = option.children.filter(childValue =>
      formData.selectedOptions.some(sel => sel.value === childValue)
    ).length;
    return selectedCount > 0 && selectedCount < option.children.length;
  };

  const Option = (props) => {
    const isChecked = props.data.isParent 
      ? isParentFullySelected(props.data)
      : isOptionSelected(props.data);
    const isIndeterminate = props.data.isParent && isParentPartiallySelected(props.data);

    return (
      <components.Option {...props}>
        <div className="flex items-center">
          <div className="relative flex items-center">
            <input
              type="checkbox"
              checked={isChecked}
              onChange={() => {}}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            {isIndeterminate && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-2 h-2 bg-blue-600 rounded-sm"></div>
              </div>
            )}
          </div>
          <span className="ml-2">{props.data.label}</span>
        </div>
      </components.Option>
    );
  };

  const handleSelectChange = (selected, actionMeta) => {
    const clickedOption = actionMeta.option;
    
    if (!clickedOption) {
      setFormData(prev => ({ ...prev, selectedOptions: selected || [] }));
      return;
    }

    // Handle parent checkbox click
    if (clickedOption.isParent) {
      const childOptions = flatOptions.filter(opt => 
        clickedOption.children.includes(opt.value)
      );
      const allChildrenSelected = childOptions.every(child =>
        formData.selectedOptions.some(sel => sel.value === child.value)
      );

      if (allChildrenSelected) {
        // Deselect all children
        const filtered = formData.selectedOptions.filter(
          opt => !clickedOption.children.includes(opt.value)
        );
        setFormData(prev => ({ ...prev, selectedOptions: filtered }));
      } else {
        // Select all children
        const existingWithoutTheseChildren = formData.selectedOptions.filter(
          opt => !clickedOption.children.includes(opt.value)
        );
        const newSelection = [...existingWithoutTheseChildren, ...childOptions];
        setFormData(prev => ({ ...prev, selectedOptions: newSelection }));
      }
    } else {
      // Handle child checkbox click
      const isCurrentlySelected = formData.selectedOptions.some(
        opt => opt.value === clickedOption.value
      );
      
      if (isCurrentlySelected) {
        const filtered = formData.selectedOptions.filter(
          opt => opt.value !== clickedOption.value
        );
        setFormData(prev => ({ ...prev, selectedOptions: filtered }));
      } else {
        setFormData(prev => ({ 
          ...prev, 
          selectedOptions: [...prev.selectedOptions, clickedOption] 
        }));
      }
    }
  };

  const handleSubmit = () => {
    if (!formData.userName || !formData.email) {
      alert('Please fill in all required fields');
      return;
    }
    const selectedLabels = formData.selectedOptions.map(opt => opt.label).join(', ');
    console.log('Form submitted:', formData);
    alert(`Submitted!\nName: ${formData.userName}\nEmail: ${formData.email}\nSelected: ${selectedLabels}`);
  };

  const handleCancel = () => {
    setFormData({
      userName: '',
      email: '',
      selectedOptions: []
    });
  };

  

  // Filter out parent options from display values
  const displayValues = formData.selectedOptions.filter(opt => !opt.isParent);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Vehicle Schedule Profile</h2>
        
        <div className="space-y-4">
          {/* Username Input */}
          <div>
            <label htmlFor="userName" className="block text-sm font-medium text-gray-700 mb-1">
              User Name
            </label>
            <input
              type="text"
              id="userName"
              value={formData.userName}
              onChange={(e) => setFormData(prev => ({ ...prev, userName: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your name"
            />
          </div>

          {/* Email Input */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              id="email"
              value={formData.email}
              onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your email"
            />
          </div>

          {/* React Select Dropdown with Checkboxes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Vehicle Schedule Profile
            </label>
            <Select
              isMulti
              options={optionGroups}
              value={displayValues}
              onChange={handleSelectChange}
              components={{ Option }}
              styles={customStyles}
              placeholder="Select options"
              closeMenuOnSelect={false}
              hideSelectedOptions={false}
              controlShouldRenderValue={true}
              className="react-select-container"
              classNamePrefix="react-select"
            />
          </div>

          {/* Display Selected Options */}
          {displayValues.length > 0 && (
            <div className="mt-2">
              <p className="text-sm text-gray-600 mb-1">Selected:</p>
              <div className="flex flex-wrap gap-2">
                {displayValues.map((option) => (
                  <span
                    key={option.value}
                    className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                  >
                    {option.label}
                    <button
                      type="button"
                      onClick={() => {
                        const filtered = formData.selectedOptions.filter(opt => opt.value !== option.value);
                        setFormData(prev => ({ ...prev, selectedOptions: filtered }));
                      }}
                      className="ml-1 text-blue-600 hover:text-blue-800"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              onClick={handleCancel}
              className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              className="flex-1 px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700 transition-colors"
            >
              Apply
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}