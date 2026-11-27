import { MapContainer, TileLayer, useMap, Marker, Popup } from 'react-leaflet'
import { Icon } from 'leaflet'

import '../../node_modules/leaflet/dist/leaflet.css';
import './map.css';
import markers from './markers.json';

export function Map() {
    return (
        <main>
            <MapContainer center={[44.660, -63.583]} zoom={13} scrollWheelZoom={false}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {
                    markers.map(entry => <Marker position={ entry.position } icon={ new Icon({ iconUrl: `icons/${entry.icon}`, popupAnchor: [0, -30], iconSize: [40, 40] })}>
                        <Popup>
                            <strong>{ entry.title }</strong><br />
                            <hr /><br />
                            { entry.info.map(info =>
                                <>
                                    { info.description }<br /><br />
                                    <hr />
                                    <em>{ info.author }</em><br /><br />
                                </>
                            )}
                        </Popup>
                    </Marker>)
                }
            </MapContainer>
        </main>
    );
}
