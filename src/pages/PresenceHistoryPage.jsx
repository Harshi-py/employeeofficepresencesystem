// import React from "react";
// import Navbar from "../components/Navbar";
// import PresenceHistory from "../components/PresenceHistory";

// const PresenceHistoryPage = ({ setIsAuthenticated }) => {
//   return (
//     <div>
//       <Navbar setIsAuthenticated={setIsAuthenticated} />
//       <div style={{ padding: "20px" }}>
//         <h1>Presence History & Timeline</h1>
//         <p style={{ color: "#666", marginBottom: "20px" }}>
//           View daily presence records for all employees. This shows the complete
//           history of when employees were in the office or working remotely on
//           each day. You can track the same employee's presence across multiple
//           days.
//         </p>
//         <PresenceHistory />
//       </div>
//     </div>
//   );
// };

// export default PresenceHistoryPage;
import React from "react";
import Navbar from "../components/Navbar";
import PresenceHistory from "../components/PresenceHistory";

const PresenceHistoryPage = ({ setIsAuthenticated }) => {
  return (
    <div>
      <Navbar setIsAuthenticated={setIsAuthenticated} />

      <div style={{ padding: "20px" }}>
        <h1>Presence History & Timeline</h1>

        <p style={{ color: "#666", marginBottom: "20px" }}>
          View employee presence records and download reports.
        </p>

        <PresenceHistory />
      </div>
    </div>
  );
};


export default PresenceHistoryPage;
