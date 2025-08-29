import React, { useState } from 'react';
import { IconBackspaceFilled, IconPencil, IconEye } from '@tabler/icons-react';

const Datasource = () => {
  const [show, setShow] = useState(false);

  // sample product links
  const productLinks = [
    'https://www.amazon.com/product1',
    'https://www.amazon.com/product2',
    'https://www.amazon.com/product3',
    'https://www.amazon.com/product4',
    'https://www.amazon.com/product5'
  ];

  const toggleTable = () => {
    setShow(true);
  };

  return (
    <div className="row">
      <div className="col-md-12 shadow-lg p-4 bg-white rounded">
        <h4 className="mb-3">New Data Source</h4>

        <form className="mb-4">
          <div className="mb-3">
            <label className="form-label fw-bold">Data Source Name</label>
            <input type="text" className="form-control" />
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Enter Website Url</label>
            <input type="text" className="form-control" placeholder="https://www.example.com" />
          </div>

          <button type="button" className="btn btn-primary" onClick={toggleTable} style={{ backgroundColor: '#cc66ff' }}>
            Fetch Product Url
          </button>
        </form>

        {show && (
          <div className="table-responsive">
            <table className="table table-striped table-hover align-middle">
              <thead className="table-dark">
                <tr>
                  <th scope="col">Sr No</th>
                  <th scope="col">Product Link</th>
                  <th scope="col" className="text-center">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {productLinks.map((link, index) => (
                  <tr key={index}>
                    <th scope="row">{index + 1}</th>
                    <td>{link}</td>
                    <td className="text-center">
                      <button type="button" className="btn btn-sm btn-outline-warning me-2">
                        <IconPencil size={18} style={{ color: '#cc66ff' }} />
                      </button>
                      <button type="button" className="btn btn-sm btn-outline-danger me-2">
                        <IconBackspaceFilled size={18} style={{ color: '#cc66ff' }} />
                      </button>
                      <button type="button" className="btn btn-sm btn-outline-success">
                        <IconEye size={18} style={{ color: '#cc66ff' }} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Datasource;
