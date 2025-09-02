import { IconBrandHipchat, IconDeviceFloppy, IconSettings, IconTemperature, IconUser } from '@tabler/icons-react';
import React from 'react';

const Setting = () => {
  return (
    <>
      <div className="row">
        <div className="col-md-12">
          <div class="container my-4">
            <div class="card shadow-lg border-0 rounded-0">
              <div class="card-body p-4">
                <h5 className="fw-bold mb-2">
                  <IconSettings size={20} className="me-3" style={{ color: '#911fc9' }} />
                  Settings
                </h5>
                <div class="d-flex justify-content-between align-items-center mb-3"></div>

                <div class="mb-4">
                  <label class="form-label fw-semibold">Select AI Model</label>
                  <select class="form-select">
                    <option selected>GPT-4o Mini - The latest and most powerful GPT model</option>
                    <option>GPT-4o Standard</option>
                    <option>GPT-3.5 Turbo</option>
                  </select>
                </div>

                <div class="mb-4">
                  <label class="form-label fw-semibold">
                    {/* <IconTemperature size={18} style={{ color: '#911fc9' }} />  */}
                    Temperature
                  </label>
                  <input type="range" class="form-range" min="0" max="1" step="0.1" value="0.6" />
                  <div class="d-flex justify-content-between small text-muted">
                    <span>Reserved</span>
                    <span>0.6</span>
                    <span>Creative</span>
                  </div>
                </div>

                <div class="mb-4">
                  <label class="form-label fw-semibold">
                    {/* <IconUser size={18} style={{ color: '#911fc9' }} />  */}
                    Role
                  </label>
                  <select class="form-select">
                    <option selected>Select a role</option>
                    <option>Assistant</option>
                    <option>Data Analyst</option>
                    <option>Content Creator</option>
                  </select>
                </div>
                <div>
                  <h6>
                    {/* <IconBrandHipchat size={18} style={{ color: '#911fc9' }} />  */}
                    Instructions
                  </h6>
                  <div className="">
                    <textarea class="form-control" rows="2" placeholder="Enter your instructions here..."></textarea>
                  </div>
                  <button class="btn mt-3 text-white rounded-0" style={{ backgroundColor: '#911fc9' }}>
                    <IconDeviceFloppy size={18} /> Update Chatbot
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Setting;
