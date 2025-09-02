import { IconTrash, IconWorld } from '@tabler/icons-react';
import React from 'react';

const Datacard = ({ data, handleData }) => {
  return (
    <>
      {data.map((item) => (
        <div className="col-md-6" key={item.id}>
          <div className="card  mb-3 mt-3 rounded-0" style={{ border: '1px solid #911fc9' }}>
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-start">
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="flexRadioDefault"
                    value={item.id}
                    style={{ border: '1px solid #911fc9' }}
                    onClick={() => handleData(item.id)}
                  />
                </div>
                <div className="flex-grow-1 ms-2">
                  <h5 className="card-title mb-1">
                    <IconWorld size={22} style={{ color: '#911fc9' }} className="me-3" />
                    {item.name}
                  </h5>
                  <a href="https://ansar-portfolio.pages.dev" target="_blank" className="text-decoration-none text-muted small">
                    {item.url}
                  </a>
                </div>

                <div className="d-flex align-items-center gap-2">
                  {item.status === 'Active' ? (
                    <span className="badge bg-success d-flex align-items-center rounded-0">
                      <i className="bi bi-check-circle-fill me-1 "></i> {item.status}
                    </span>
                  ) : (
                    <span className="badge bg-danger d-flex align-items-center rounded-0">
                      <i className="bi bi-x-circle-fill me-1"></i> {item.status}
                    </span>
                  )}

                  <button className="btn btn-light btn-sm text-danger border-0" title="Delete">
                    <IconTrash size={18} style={{ color: '#911fc9' }} />
                  </button>
                </div>
              </div>

              <hr className="my-3" />

              <div className="row text-muted small">
                <div className="col-md-8">
                  <strong>Date Added:</strong> 2025-08-31
                </div>

                <div className="col-md-4">
                  <strong>Links:</strong> {item.links}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export default Datacard;
