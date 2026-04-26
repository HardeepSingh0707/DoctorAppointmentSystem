const fs = require('fs');

let doc = fs.readFileSync('src/pages/Doctor.jsx', 'utf-8');

// Insert import at the top
doc = "import { staffMembers } from '../data/staff';\\n" + doc;

// Remove the local staffMembers array
const startIndex = doc.indexOf('const staffMembers = [');
if (startIndex !== -1) {
    const endStr = "];";
    // Find the closing bracket of the array by searching for '];' after startIndex
    // But since the array has comments, let's just use string indexOf
    // Wait, let's just find "const departmentsList = ['All', ...new Set(staffMembers.map(staff => staff.department))];"
    const nextCodeIndex = doc.indexOf('const departmentsList =');
    if (nextCodeIndex !== -1) {
        doc = doc.substring(0, startIndex) + doc.substring(nextCodeIndex);
    }
}

fs.writeFileSync('src/pages/Doctor.jsx', doc, 'utf-8');
console.log("Updated Doctor.jsx");
