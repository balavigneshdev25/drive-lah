import { useSelector, useDispatch } from "react-redux";
import { setSerialNumber, setToggle } from "../../../redux/deviceSlice";
import "./devices.scss";
import DeviceImageUpload from "./deviceImageUpload";

export default function DevicesComp() {
  const device = useSelector((state) => state.devices);
  const dispatch = useDispatch();

  return (
    <div className="device-wrapper">
      <div className="header-content">
        <h1>Device management</h1>
        <p>
          Add details of the device, if any already installed on your car. If
          none, then continue.
        </p>
      </div>

      <div className="border-line"></div>

      <div className="device-list">
        {device?.devices?.map((item, index) => (
          <div key={index} className="devices-section">
            <h3>{`Device ${index + 1}`}</h3>

            <div className="device-box">
              <p>Device type</p>

              <div className="first-row">
                <div className="device-type">
                  <div className="device-type-box">{item.deviceType}</div>
                </div>

                {item?.isVisibleToggle && (
                  <div className="toggle-section">
                    <div className="toggle-device">
                      <h3>Bringing your own device?</h3>

                      <div
                        className={`toggle ${item.toggleState ? "on" : ""}`}
                        onClick={() =>
                          dispatch(
                            setToggle({ index, value: !item.toggleState })
                          )
                        }
                      >
                        <div className="toggle-circle"></div>
                      </div>
                    </div>

                    <p>
                      Toggle this on if you're bringing your own device. Leave
                      it off if Drive mate is to provide the device.
                    </p>
                  </div>
                )}
              </div>

              {item?.toggleState && (
                <div className="second-row-wrapper open">
                  <div className="second-row">
                    <div className="serier-number">
                      <label>Serial number</label>
                      <input
                        type="text"
                        placeholder="Enter the serial number of the device"
                        value={item.serialNumber}
                        onChange={(e) =>
                          dispatch(
                            setSerialNumber({ index, value: e.target.value })
                          )
                        }
                      />
                    </div>

                    <div className="image-section">
                      <DeviceImageUpload item={item} index={index} />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="border-line"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
