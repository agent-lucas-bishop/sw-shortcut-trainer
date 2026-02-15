export interface Shortcut {
  id: string;
  command: string;
  shortcut: string;
  category: Category;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'expert';
}

export type Category = 'Sketch' | 'Features' | 'Assembly' | 'Drawing' | 'View' | 'File/Edit' | 'Navigation';

export const categories: Category[] = ['Sketch', 'Features', 'Assembly', 'Drawing', 'View', 'File/Edit', 'Navigation'];

export const shortcuts: Shortcut[] = [
  // === SKETCH (14) ===
  { id: 's1', command: 'Line', shortcut: 'L', category: 'Sketch', description: 'Draw a line in sketch mode', difficulty: 'beginner' },
  { id: 's2', command: 'Circle', shortcut: 'C', category: 'Sketch', description: 'Draw a circle in sketch mode', difficulty: 'beginner' },
  { id: 's3', command: 'Rectangle', shortcut: 'R', category: 'Sketch', description: 'Draw a corner rectangle', difficulty: 'beginner' },
  { id: 's4', command: 'Smart Dimension', shortcut: 'D', category: 'Sketch', description: 'Add a dimension to sketch entities', difficulty: 'beginner' },
  { id: 's5', command: 'Trim Entities', shortcut: 'T', category: 'Sketch', description: 'Trim sketch entities at intersections', difficulty: 'beginner' },
  { id: 's6', command: 'Mirror Entities', shortcut: 'Ctrl+Shift+M', category: 'Sketch', description: 'Mirror sketch entities about a centerline', difficulty: 'intermediate' },
  { id: 's7', command: 'Offset Entities', shortcut: 'O', category: 'Sketch', description: 'Offset sketch entities by a distance', difficulty: 'intermediate' },
  { id: 's8', command: 'Convert Entities', shortcut: 'Ctrl+Shift+E', category: 'Sketch', description: 'Convert model edges to sketch entities', difficulty: 'intermediate' },
  { id: 's9', command: 'Construction Geometry', shortcut: 'Q', category: 'Sketch', description: 'Toggle construction geometry mode', difficulty: 'intermediate' },
  { id: 's10', command: 'Polygon', shortcut: 'G', category: 'Sketch', description: 'Draw a regular polygon', difficulty: 'expert' },
  { id: 's11', command: 'Spline', shortcut: 'S', category: 'Sketch', description: 'Draw a spline curve', difficulty: 'intermediate' },
  { id: 's12', command: 'Move Entities', shortcut: 'Ctrl+M', category: 'Sketch', description: 'Move sketch entities', difficulty: 'expert' },
  { id: 's13', command: 'Linear Sketch Pattern', shortcut: 'Ctrl+Shift+L', category: 'Sketch', description: 'Create a linear pattern of sketch entities', difficulty: 'expert' },
  { id: 's14', command: 'Extend Entities', shortcut: 'X', category: 'Sketch', description: 'Extend a sketch entity to nearest boundary', difficulty: 'intermediate' },

  // === FEATURES (16) ===
  { id: 'f1', command: 'Extrude Boss/Base', shortcut: 'Ctrl+Shift+B', category: 'Features', description: 'Create an extruded boss or base feature', difficulty: 'beginner' },
  { id: 'f2', command: 'Extrude Cut', shortcut: 'Ctrl+Shift+C', category: 'Features', description: 'Create an extruded cut feature', difficulty: 'beginner' },
  { id: 'f3', command: 'Fillet', shortcut: 'Ctrl+Shift+F', category: 'Features', description: 'Add a fillet to edges or faces', difficulty: 'beginner' },
  { id: 'f4', command: 'Chamfer', shortcut: 'Ctrl+Shift+H', category: 'Features', description: 'Add a chamfer to edges', difficulty: 'intermediate' },
  { id: 'f5', command: 'Revolve Boss/Base', shortcut: 'Ctrl+Shift+R', category: 'Features', description: 'Create a revolved boss or base', difficulty: 'intermediate' },
  { id: 'f6', command: 'Linear Pattern', shortcut: 'Ctrl+Shift+4', category: 'Features', description: 'Create a linear pattern of features', difficulty: 'intermediate' },
  { id: 'f7', command: 'Circular Pattern', shortcut: 'Ctrl+Shift+5', category: 'Features', description: 'Create a circular pattern of features', difficulty: 'intermediate' },
  { id: 'f8', command: 'Mirror Feature', shortcut: 'Ctrl+Shift+6', category: 'Features', description: 'Mirror features about a plane', difficulty: 'intermediate' },
  { id: 'f9', command: 'Shell', shortcut: 'Ctrl+Shift+S', category: 'Features', description: 'Hollow out a solid body', difficulty: 'intermediate' },
  { id: 'f10', command: 'Draft', shortcut: 'Ctrl+Shift+D', category: 'Features', description: 'Add draft angle to faces', difficulty: 'expert' },
  { id: 'f11', command: 'Rib', shortcut: 'Ctrl+Shift+I', category: 'Features', description: 'Create a rib feature for structural support', difficulty: 'expert' },
  { id: 'f12', command: 'Hole Wizard', shortcut: 'Ctrl+Shift+W', category: 'Features', description: 'Create standard hole types', difficulty: 'intermediate' },
  { id: 'f13', command: 'Loft', shortcut: 'Ctrl+Shift+L', category: 'Features', description: 'Create a loft between profiles', difficulty: 'expert' },
  { id: 'f14', command: 'Sweep', shortcut: 'Ctrl+Shift+P', category: 'Features', description: 'Create a sweep along a path', difficulty: 'expert' },
  { id: 'f15', command: 'Wrap', shortcut: 'Ctrl+Shift+7', category: 'Features', description: 'Wrap a sketch onto a surface', difficulty: 'expert' },
  { id: 'f16', command: 'Reference Geometry (Plane)', shortcut: 'Ctrl+Shift+N', category: 'Features', description: 'Create a reference plane', difficulty: 'intermediate' },

  // === ASSEMBLY (12) ===
  { id: 'a1', command: 'Mate', shortcut: 'Ctrl+M', category: 'Assembly', description: 'Add a mate constraint between components', difficulty: 'beginner' },
  { id: 'a2', command: 'Insert Component', shortcut: 'Ctrl+Shift+A', category: 'Assembly', description: 'Insert a component into the assembly', difficulty: 'beginner' },
  { id: 'a3', command: 'Move Component', shortcut: 'Ctrl+Shift+M', category: 'Assembly', description: 'Move a component in the assembly', difficulty: 'beginner' },
  { id: 'a4', command: 'Rotate Component', shortcut: 'Ctrl+Shift+R', category: 'Assembly', description: 'Rotate a component in the assembly', difficulty: 'intermediate' },
  { id: 'a5', command: 'Hide/Show Component', shortcut: 'Tab', category: 'Assembly', description: 'Toggle component visibility', difficulty: 'beginner' },
  { id: 'a6', command: 'Exploded View', shortcut: 'Ctrl+Shift+E', category: 'Assembly', description: 'Create or edit an exploded view', difficulty: 'intermediate' },
  { id: 'a7', command: 'Interference Detection', shortcut: 'Ctrl+Shift+I', category: 'Assembly', description: 'Check for interference between components', difficulty: 'expert' },
  { id: 'a8', command: 'Smart Fasteners', shortcut: 'Ctrl+Shift+F', category: 'Assembly', description: 'Add fasteners to holes automatically', difficulty: 'expert' },
  { id: 'a9', command: 'Linear Component Pattern', shortcut: 'Ctrl+Shift+4', category: 'Assembly', description: 'Create a linear pattern of components', difficulty: 'expert' },
  { id: 'a10', command: 'Isolate', shortcut: 'Ctrl+Shift+Q', category: 'Assembly', description: 'Isolate selected components', difficulty: 'intermediate' },
  { id: 'a11', command: 'Replace Component', shortcut: 'Ctrl+Shift+X', category: 'Assembly', description: 'Replace one component with another', difficulty: 'expert' },
  { id: 'a12', command: 'Edit Component', shortcut: 'Enter', category: 'Assembly', description: 'Edit a component in context', difficulty: 'beginner' },

  // === DRAWING (10) ===
  { id: 'd1', command: 'Model View', shortcut: 'Ctrl+Shift+V', category: 'Drawing', description: 'Insert a model view into a drawing', difficulty: 'beginner' },
  { id: 'd2', command: 'Section View', shortcut: 'Ctrl+Shift+S', category: 'Drawing', description: 'Create a section view', difficulty: 'intermediate' },
  { id: 'd3', command: 'Detail View', shortcut: 'Ctrl+Shift+D', category: 'Drawing', description: 'Create a detail view', difficulty: 'intermediate' },
  { id: 'd4', command: 'Note', shortcut: 'N', category: 'Drawing', description: 'Add a text note annotation', difficulty: 'beginner' },
  { id: 'd5', command: 'Smart Dimension (Drawing)', shortcut: 'D', category: 'Drawing', description: 'Add a reference dimension', difficulty: 'beginner' },
  { id: 'd6', command: 'Centerline', shortcut: 'Ctrl+Shift+L', category: 'Drawing', description: 'Add a centerline to a view', difficulty: 'intermediate' },
  { id: 'd7', command: 'Center Mark', shortcut: 'Ctrl+Shift+K', category: 'Drawing', description: 'Add center marks to circles/arcs', difficulty: 'intermediate' },
  { id: 'd8', command: 'Bill of Materials', shortcut: 'Ctrl+Shift+B', category: 'Drawing', description: 'Insert a bill of materials table', difficulty: 'intermediate' },
  { id: 'd9', command: 'Balloon', shortcut: 'Ctrl+Shift+N', category: 'Drawing', description: 'Add balloon annotations', difficulty: 'intermediate' },
  { id: 'd10', command: 'Projected View', shortcut: 'Ctrl+Shift+P', category: 'Drawing', description: 'Create a projected orthographic view', difficulty: 'beginner' },

  // === VIEW (12) ===
  { id: 'v1', command: 'Zoom to Fit', shortcut: 'F', category: 'View', description: 'Fit the entire model in the viewport', difficulty: 'beginner' },
  { id: 'v2', command: 'Zoom to Area', shortcut: 'Z', category: 'View', description: 'Zoom into a selected area', difficulty: 'beginner' },
  { id: 'v3', command: 'Front View', shortcut: 'Ctrl+1', category: 'View', description: 'Set view orientation to front', difficulty: 'beginner' },
  { id: 'v4', command: 'Back View', shortcut: 'Ctrl+2', category: 'View', description: 'Set view orientation to back', difficulty: 'intermediate' },
  { id: 'v5', command: 'Left View', shortcut: 'Ctrl+3', category: 'View', description: 'Set view orientation to left', difficulty: 'intermediate' },
  { id: 'v6', command: 'Right View', shortcut: 'Ctrl+4', category: 'View', description: 'Set view orientation to right', difficulty: 'intermediate' },
  { id: 'v7', command: 'Top View', shortcut: 'Ctrl+5', category: 'View', description: 'Set view orientation to top', difficulty: 'beginner' },
  { id: 'v8', command: 'Bottom View', shortcut: 'Ctrl+6', category: 'View', description: 'Set view orientation to bottom', difficulty: 'intermediate' },
  { id: 'v9', command: 'Isometric View', shortcut: 'Ctrl+7', category: 'View', description: 'Set view to isometric orientation', difficulty: 'beginner' },
  { id: 'v10', command: 'Section View (Model)', shortcut: 'Ctrl+Shift+X', category: 'View', description: 'Toggle section view of the model', difficulty: 'expert' },
  { id: 'v11', command: 'Wireframe', shortcut: 'Ctrl+Shift+W', category: 'View', description: 'Toggle wireframe display', difficulty: 'intermediate' },
  { id: 'v12', command: 'Hidden Lines Visible', shortcut: 'Ctrl+Shift+H', category: 'View', description: 'Show hidden lines', difficulty: 'expert' },

  // === FILE/EDIT (12) ===
  { id: 'fe1', command: 'New Document', shortcut: 'Ctrl+N', category: 'File/Edit', description: 'Create a new document', difficulty: 'beginner' },
  { id: 'fe2', command: 'Open', shortcut: 'Ctrl+O', category: 'File/Edit', description: 'Open an existing document', difficulty: 'beginner' },
  { id: 'fe3', command: 'Save', shortcut: 'Ctrl+S', category: 'File/Edit', description: 'Save the current document', difficulty: 'beginner' },
  { id: 'fe4', command: 'Save As', shortcut: 'Ctrl+Shift+S', category: 'File/Edit', description: 'Save with a new name or format', difficulty: 'beginner' },
  { id: 'fe5', command: 'Print', shortcut: 'Ctrl+P', category: 'File/Edit', description: 'Print the current document', difficulty: 'beginner' },
  { id: 'fe6', command: 'Undo', shortcut: 'Ctrl+Z', category: 'File/Edit', description: 'Undo the last action', difficulty: 'beginner' },
  { id: 'fe7', command: 'Redo', shortcut: 'Ctrl+Y', category: 'File/Edit', description: 'Redo the last undone action', difficulty: 'beginner' },
  { id: 'fe8', command: 'Copy', shortcut: 'Ctrl+C', category: 'File/Edit', description: 'Copy selected entities', difficulty: 'beginner' },
  { id: 'fe9', command: 'Paste', shortcut: 'Ctrl+V', category: 'File/Edit', description: 'Paste copied entities', difficulty: 'beginner' },
  { id: 'fe10', command: 'Select All', shortcut: 'Ctrl+A', category: 'File/Edit', description: 'Select all entities', difficulty: 'beginner' },
  { id: 'fe11', command: 'Delete', shortcut: 'Delete', category: 'File/Edit', description: 'Delete selected entities', difficulty: 'beginner' },
  { id: 'fe12', command: 'Rebuild', shortcut: 'Ctrl+Q', category: 'File/Edit', description: 'Rebuild the model (force rebuild all)', difficulty: 'intermediate' },

  // === NAVIGATION (10) ===
  { id: 'n1', command: 'Pan', shortcut: 'Ctrl+Middle Mouse', category: 'Navigation', description: 'Pan the view', difficulty: 'beginner' },
  { id: 'n2', command: 'Rotate View', shortcut: 'Middle Mouse', category: 'Navigation', description: 'Rotate the 3D view', difficulty: 'beginner' },
  { id: 'n3', command: 'Zoom In/Out', shortcut: 'Scroll Wheel', category: 'Navigation', description: 'Zoom in or out', difficulty: 'beginner' },
  { id: 'n4', command: 'Previous View', shortcut: 'Ctrl+Shift+Z', category: 'Navigation', description: 'Return to the previous view orientation', difficulty: 'intermediate' },
  { id: 'n5', command: 'Normal To', shortcut: 'Ctrl+8', category: 'Navigation', description: 'Orient view normal to selected face', difficulty: 'intermediate' },
  { id: 'n6', command: 'Zoom to Selection', shortcut: 'Ctrl+Shift+F', category: 'Navigation', description: 'Zoom to fit selected entities', difficulty: 'intermediate' },
  { id: 'n7', command: 'Magnifying Glass', shortcut: 'G', category: 'Navigation', description: 'Activate magnifying glass at cursor', difficulty: 'expert' },
  { id: 'n8', command: 'Rotate 90° CW', shortcut: 'Alt+Right Arrow', category: 'Navigation', description: 'Rotate view 90° clockwise', difficulty: 'expert' },
  { id: 'n9', command: 'Rotate 90° CCW', shortcut: 'Alt+Left Arrow', category: 'Navigation', description: 'Rotate view 90° counter-clockwise', difficulty: 'expert' },
  { id: 'n10', command: 'Roll View', shortcut: 'Alt+Middle Mouse', category: 'Navigation', description: 'Roll the view around the screen axis', difficulty: 'expert' },
];

export function getShortcutsByDifficulty(level: 'beginner' | 'intermediate' | 'expert'): Shortcut[] {
  if (level === 'beginner') return shortcuts.filter(s => s.difficulty === 'beginner');
  if (level === 'intermediate') return shortcuts.filter(s => s.difficulty !== 'expert');
  return shortcuts;
}

export function getShortcutsByCategory(category: Category): Shortcut[] {
  return shortcuts.filter(s => s.category === category);
}
