import React, { useState } from 'react';
import { IconBackspaceFilled, IconPencil, IconEye, IconTrash, IconDatabase } from '@tabler/icons-react';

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
        <h5 className="fw-bold mb-2">
          <IconDatabase size={20} className="me-3" style={{ color: '#911fc9' }} />
          New Data Source
        </h5>

        <form className="mb-4 mt-4">
          <div className="mb-3">
            <label className="form-label fw-bold">Data Source Name</label>
            <input type="text" className="form-control" />
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Enter Website Url</label>
            <input type="text" className="form-control" placeholder="https://www.example.com" />
          </div>

          <button type="button" className="btn text-white rounded-0" onClick={toggleTable} style={{ backgroundColor: '#911fc9' }}>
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
                      <button
                        type="button"
                        className="btn btn-sm btn btn-outline-light me-2 rounded-0"
                        style={{ border: '1px solid #911fc9' }}
                      >
                        <IconPencil size={18} style={{ color: '#911fc9', borderColor: '#911fc9' }} />
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn btn-outline-light me-2 rounded-0"
                        style={{ border: '1px solid #911fc9' }}
                      >
                        <IconTrash size={18} style={{ color: '#911fc9' }} />
                      </button>
                      <button type="button" className="btn btn-sm btn btn-outline-light rounded-0" style={{ border: '1px solid #911fc9' }}>
                        <IconEye size={18} style={{ color: '#911fc9' }} />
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
