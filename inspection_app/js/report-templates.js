/*
 * Inspection report templates for asphalt paving, soil compaction and concrete field inspections.
 * Each template is a plain JavaScript object with a human‑readable name and a list of sections.
 * A section contains a title and an array of field definitions. Each field definition
 * specifies an id used for storing the answer, a label shown to the user,
 * an input type, optional placeholder text, a flag to mark whether it is required,
 * and a list of options when the type is "select" or "radio".
 */

const TEMPLATES = {
  asphalt: {
    name: "Asphalt Paving Inspection",
    sections: [
      {
        title: "Report Header",
        fields: [
          { id: "report_date", label: "Report Date", type: "date", required: true },
          { id: "inspector_name", label: "Inspector Name", type: "text", placeholder: "John Doe", required: true },
          { id: "company", label: "Company", type: "text", placeholder: "Inspector Company" },
          { id: "project_name", label: "Project Name", type: "text" },
          { id: "project_number", label: "Project Number", type: "text" },
          { id: "location", label: "Location", type: "text" },
          { id: "shift", label: "Shift", type: "select", options: ["Day", "Night"], required: true },
          { id: "start_time", label: "Start Time", type: "time" },
          { id: "end_time", label: "End Time", type: "time" }
        ]
      },
      {
        title: "Weather / Site Conditions",
        fields: [
          { id: "ambient_temp", label: "Ambient Temperature", type: "number", placeholder: "°F" },
          { id: "surface_temp", label: "Surface Temperature", type: "number", placeholder: "°F" },
          { id: "weather", label: "Weather", type: "select", options: ["Clear", "Cloudy", "Rain", "Windy", "Fog"] },
          { id: "wind", label: "Wind", type: "text", placeholder: "mph" },
          { id: "surface_dryness", label: "Surface Dryness", type: "select", options: ["Dry", "Damp", "Wet"] }
        ]
      },
      {
        title: "Production / Material",
        fields: [
          { id: "mix_type", label: "Mix Type", type: "text", placeholder: "e.g., 3/8""" },
          { id: "binder_grade", label: "Binder Grade", type: "text", placeholder: "e.g., PG 64-16" },
          { id: "plant_source", label: "Plant Source", type: "text" },
          { id: "truck_count", label: "Truck Count", type: "number" },
          { id: "tons_placed", label: "Tons Placed", type: "number" }
        ]
      },
      {
        title: "Placement Area",
        fields: [
          { id: "lane", label: "Lane/Location", type: "text" },
          { id: "station_limits", label: "Station Limits", type: "text", placeholder: "e.g., 12+00 to 15+00" },
          { id: "width", label: "Width (ft)", type: "number" },
          { id: "thickness", label: "Thickness (in)", type: "number" },
          { id: "lift_type", label: "Lift Type", type: "select", options: ["Base", "Binder", "Surface"] }
        ]
      },
      {
        title: "Testing / Inspection",
        fields: [
          { id: "density_test_type", label: "Density Test Type", type: "select", options: ["Core", "Nuclear Gauge", "Density Gauge"] },
          { id: "test_locations", label: "Test Locations", type: "textarea", placeholder: "Location and station limits of tests" },
          { id: "segregation", label: "Segregation Observed", type: "select", options: ["No", "Yes"] },
          { id: "smoothness", label: "Smoothness Observations", type: "textarea" },
          { id: "sample_taken", label: "Sample Taken", type: "select", options: ["Yes", "No"] }
        ]
      },
      {
        title: "Issues / Delays",
        fields: [
          { id: "issue_type", label: "Issue Type", type: "text", placeholder: "e.g., equipment breakdown" },
          { id: "issue_description", label: "Description", type: "textarea" },
          { id: "responsible_party", label: "Responsible Party", type: "text" },
          { id: "delay_duration", label: "Delay Duration (hrs)", type: "number" }
        ]
      },
      {
        title: "Sign‑off",
        fields: [
          { id: "inspector_signature", label: "Inspector Signature", type: "text" },
          { id: "final_notes", label: "Final Notes", type: "textarea" }
        ]
      }
    ]
  },
  soil: {
    name: "Soil Compaction Inspection",
    sections: [
      {
        title: "Report Header",
        fields: [
          { id: "report_date", label: "Report Date", type: "date", required: true },
          { id: "inspector_name", label: "Inspector Name", type: "text", required: true },
          { id: "project_name", label: "Project Name", type: "text" },
          { id: "location", label: "Location", type: "text" }
        ]
      },
      {
        title: "Area / Operation",
        fields: [
          { id: "area_tested", label: "Area Tested", type: "text" },
          { id: "lift_number", label: "Lift Number", type: "number" },
          { id: "lift_thickness", label: "Lift Thickness (in)", type: "number" },
          { id: "material_type", label: "Material Type", type: "text" },
          { id: "grading_observations", label: "Grading Observations", type: "textarea" }
        ]
      },
      {
        title: "Compaction Operation",
        fields: [
          { id: "equipment_used", label: "Equipment Used", type: "textarea", placeholder: "List of compaction equipment" },
          { id: "passes", label: "Number of Passes", type: "number" },
          { id: "moisture_conditioning", label: "Moisture Conditioning Performed", type: "select", options: ["Yes", "No"] },
          { id: "scarification", label: "Scarification Performed", type: "select", options: ["Yes", "No"] }
        ]
      },
      {
        title: "Testing",
        fields: [
          { id: "test_method", label: "Test Method", type: "select", options: ["ASTM D1556", "ASTM D6938", "ASTM D2922"] },
          { id: "wet_density", label: "Wet Density (pcf)", type: "number" },
          { id: "dry_density", label: "Dry Density (pcf)", type: "number" },
          { id: "moisture_content", label: "Moisture Content (%)", type: "number" },
          { id: "relative_compaction", label: "Relative Compaction (%)", type: "number" },
          { id: "pass_fail", label: "Pass / Fail", type: "select", options: ["Pass", "Fail"] }
        ]
      },
      {
        title: "Observations",
        fields: [
          { id: "unstable_areas", label: "Unstable Areas", type: "textarea" },
          { id: "pumping", label: "Pumping Observed", type: "select", options: ["Yes", "No"] },
          { id: "yielding", label: "Yielding Observed", type: "select", options: ["Yes", "No"] },
          { id: "rutting", label: "Rutting Observed", type: "select", options: ["Yes", "No"] }
        ]
      },
      {
        title: "Sign‑off",
        fields: [
          { id: "inspector_signature", label: "Inspector Signature", type: "text" },
          { id: "final_notes", label: "Final Notes", type: "textarea" }
        ]
      }
    ]
  },
  concrete: {
    name: "Concrete Inspection",
    sections: [
      {
        title: "Report Header",
        fields: [
          { id: "report_date", label: "Report Date", type: "date", required: true },
          { id: "inspector_name", label: "Inspector Name", type: "text", required: true },
          { id: "project_name", label: "Project Name", type: "text" },
          { id: "location", label: "Location", type: "text" }
        ]
      },
      {
        title: "Pour Information",
        fields: [
          { id: "pour_location", label: "Pour Location", type: "text" },
          { id: "element_type", label: "Element/Type", type: "text" },
          { id: "placement_start", label: "Placement Start Time", type: "time" },
          { id: "placement_end", label: "Placement End Time", type: "time" },
          { id: "pump_used", label: "Pump Used", type: "select", options: ["Yes", "No"] }
        ]
      },
      {
        title: "Material / Batch Info",
        fields: [
          { id: "mix_design", label: "Mix Design", type: "text" },
          { id: "batch_plant", label: "Batch Plant", type: "text" },
          { id: "ticket_number", label: "Ticket Number", type: "text" },
          { id: "time_batched", label: "Time Batched", type: "time" },
          { id: "admixtures", label: "Admixtures", type: "textarea" }
        ]
      },
      {
        title: "Field Tests",
        fields: [
          { id: "slump", label: "Slump (in)", type: "number" },
          { id: "air_content", label: "Air Content (%)", type: "number" },
          { id: "concrete_temp", label: "Concrete Temperature (°F)", type: "number" },
          { id: "unit_weight", label: "Unit Weight (pcf)", type: "number" },
          { id: "pass_fail", label: "Pass / Fail", type: "select", options: ["Pass", "Fail"] }
        ]
      },
      {
        title: "Placement Observations",
        fields: [
          { id: "consolidation", label: "Consolidation Observations", type: "textarea" },
          { id: "segregation", label: "Segregation Observed", type: "select", options: ["No", "Yes"] },
          { id: "finishing_quality", label: "Finishing Quality", type: "textarea" },
          { id: "curing_method", label: "Curing Method", type: "text" }
        ]
      },
      {
        title: "Sign‑off",
        fields: [
          { id: "inspector_signature", label: "Inspector Signature", type: "text" },
          { id: "final_notes", label: "Final Notes", type: "textarea" }
        ]
      }
    ]
  }
};

// Expose templates to other scripts.
if (typeof window !== 'undefined') {
  window.TEMPLATES = TEMPLATES;
}