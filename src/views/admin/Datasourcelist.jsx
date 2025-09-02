import { IconCheck, IconEdit, IconList, IconPencil, IconPlus, IconRefresh, IconSearch, IconTrash } from '@tabler/icons-react';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Datacard from '../../components/datasourceCard/Datacard';

const data = [
  {
    id: 1,
    name: 'Company Test 123455',
    url: 'https://ansar-portfolio.pages.dev',
    status: 'Active',
    links: 10
  },
  {
    id: 2,
    name: 'Company Test 78383',
    url: 'https://amazon.com/product/2',
    status: 'Active',
    links: 20
  },
  {
    id: 3,
    name: 'Company Test 377232',
    url: 'https://amazon.com/product/3',
    status: 'inactive',
    links: 30
  },
  {
    id: 4,
    name: 'Company Test 123455',
    url: 'https://amazon.com/product/4',
    status: 'Active',
    links: 40
  },
  {
    id: 5,
    name: 'Company Test 78383',
    url: 'https://flipkart.com/product/5',
    status: 'Active',
    links: 50
  },
  {
    id: 6,
    name: 'Company Test 377232',
    url: 'https://amazon.com/product/6',
    status: 'inactive',
    links: 24
  }
];

const Datasourcelist = () => {
  const [selectedData, setSelectedData] = useState([]);
  const handleData = (id) => {
    const newdata = data.filter((item) => item.id === id);
    setSelectedData(newdata);
  };
  console.log(selectedData);
  return (
    <>
      <div className="row">
        <div className="col-md-12 shadow-lg p-4 bg-white overflow-auto" style={{ height: '450px' }}>
          <div className="row align-items-center">
            {/* Left Side */}
            <div className="col-md-4 mb-3 mb-md-0">
              <h5 className="fw-bold mb-2">
                <IconList size={20} className="me-3" style={{ color: '#911fc9' }} />
                Data Source List
              </h5>
              <p className="text-muted mb-0">Connect and manage your data sources easily</p>
            </div>

            {/* Right Side */}
            <div className="col-md-8">
              <div className="d-flex justify-content-end gap-2 flex-wrap">
                {/* Search Bar */}
                <div className="input-group" style={{ maxWidth: '300px' }}>
                  <input type="text" className="form-control rounded-0" placeholder="Search data source..." />
                  <button className="btn btn-outline text-white rounded-0" type="button" style={{ backgroundColor: '#911fc9' }}>
                    <IconSearch size={18} />
                  </button>
                </div>

                {/* Add Button */}
                <Link
                  to="/datasource"
                  className="btn btn-outline d-flex align-items-center text-white rounded-0"
                  style={{ backgroundColor: '#911fc9' }}
                >
                  <IconPlus size={18} /> Add Data Source
                </Link>
              </div>
            </div>
          </div>

          {/* Placeholder for the list of data sources */}
          <div className="row">
            <hr className="my-3" />
            <Datacard data={data} handleData={handleData} />
          </div>
        </div>

        <div className="col-md-12 mt-5 mb-4 ">
          <h6>Data Source Details</h6>
          <hr />
          <div className="row d-flex">
            <div className="col-md-6" style={{ borderRight: '1px solid #911fc9' }}>
              <div className="mb-3">
                <label>Data Source Name</label>
                <input type="text" className="form-control mt-2" value={selectedData[0]?.name} placeholder="Data Source Name" />
              </div>
              <div className="mb-3">
                <label>Website</label>
                <input type="text" className="form-control mt-2" value={selectedData[0]?.url} placeholder="Data Source website" />
              </div>
              <div className="mb-3 d-flex justify-content-between" style={{ color: 'grey' }}>
                <p>
                  <IconSearch className="me-2" size={18} style={{ color: '#911fc9' }} />
                  This will crawl all the links again.
                </p>
                <button className="btn btn-outline-dark rounded-0">
                  <IconRefresh size={18} className="me-2" style={{ color: '#911fc9' }} />
                  Re-Fetch
                </button>
              </div>
              <hr />
              <div className="mb-3">
                <div className="d-flex justify-content-between">
                  <h6>Source Links</h6>
                  <h6>{selectedData[0]?.links}</h6>
                </div>
                <div className="d-flex justify-content-between">
                  <h6>Detected Characters</h6>
                  <h6>5000000</h6>
                </div>
                <div className="d-flex justify-content-between">
                  <h6>Total Detected Characters</h6>
                  <h6>90000000</h6>
                </div>
              </div>
              <div className="mb-3">
                <button className="btn w-100 text-white rounded-0" style={{ backgroundColor: '#911fc9' }}>
                  Update Data Source
                </button>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card shadow-sm border-0 ">
                <div className="card-header bg-white d-flex justify-content-between align-items-center">
                  <h6 className="mb-0 fw-bold">
                    <i className="bi bi-link-45deg me-1 text-primary"></i> Included Links
                  </h6>
                  <button className="btn btn-sm rounded-0" style={{ backgroundColor: '#911fc9' }}>
                    <IconPlus size={18} className="text-white" />
                  </button>
                </div>

                <div className="table-responsive">
                  <table className="table table-hover align-middle mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>URL</th>
                        <th style={{ width: '120px' }}>Size</th>
                        <th style={{ width: '100px' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <a
                            href="https://miranatoys.com/in/shop/mr-robot-talk-back-toy-for-kids-3-voice-changing-effects-onboarded-music/DCA-AEB"
                            target="_blank"
                            className="text-decoration-none text-primary"
                          >
                            https://miranatoys.com/in/shop/mr-robot-talk-back-toy-for-kids-3-voice-changing-effects-onboarded-music/DCA-AEB
                          </a>
                        </td>
                        <td>288121</td>
                        <td>
                          <button className="btn btn-sm btn-outline-light me-1 rounded-0" style={{ border: '1px solid #911fc9' }}>
                            <IconPencil size={18} style={{ color: '#911fc9' }} />
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn btn-outline-light me-2 rounded-0"
                            style={{ border: '1px solid #911fc9' }}
                          >
                            <IconTrash size={18} style={{ color: '#911fc9' }} />
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <a
                            href="https://miranatoys.com/in/shop/moon-walker/ACT-UEO"
                            target="_blank"
                            className="text-decoration-none text-primary"
                          >
                            https://miranatoys.com/in/shop/moon-walker/ACT-UEO
                          </a>
                        </td>
                        <td>426185</td>
                        <td>
                          <button className="btn btn-sm btn-outline-light me-1 rounded-0" style={{ border: '1px solid #911fc9' }}>
                            <IconPencil size={18} style={{ color: '#911fc9' }} />
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn btn-outline-light me-2 rounded-0"
                            style={{ border: '1px solid #911fc9' }}
                          >
                            <IconTrash size={18} style={{ color: '#911fc9' }} />
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
          <hr />
        </div>
      </div>
    </>
  );
};

export default Datasourcelist;
