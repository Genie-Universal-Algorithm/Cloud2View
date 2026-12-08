window.Cloud2ViewResults = {
  "systems": {
    "default": "vggt",
    "fps": 15,
    "frames": 80,
    "zoom": 2.6,
    "methods": {
      "vggt": "VGGT-Diff",
      "raw": "Raw rendering"
    },
    "scenes": [
      {
        "label": "Office",
        "id": "cc5237fd77/clip_000001"
      },
      {
        "label": "Bathroom",
        "id": "5942004064/clip_000003"
      },
      {
        "label": "Workshop",
        "id": "c5439f4607/clip_000000"
      }
    ]
  },
  "shared": {
    "default": "fastvr",
    "fps": 8,
    "frames": 17,
    "zoom": 3.2,
    "methods": {
      "fastvr": "FastVR",
      "fa": "FixAnything",
      "vc": "ViewCrafter",
      "raw": "Raw rendering",
      "gt": "Ground truth"
    },
    "scenes": [
      {
        "label": "Stairwell",
        "id": "13c3e046d7/clip_000001"
      },
      {
        "label": "Kitchen",
        "id": "3db0a1c8f3/clip_000000"
      },
      {
        "label": "Bedroom",
        "id": "25f3b7a318/clip_000002"
      }
    ]
  },
  "fixed": {
    "default": "single",
    "fps": 6,
    "frames": 31,
    "zoom": 2.6,
    "methods": {
      "single": "Single-frame continuation",
      "vggt": "VGGT-Diff",
      "fa_src6": "FixAnything",
      "fastvr": "FastVR"
    },
    "scenes": [
      {
        "label": "Bathroom",
        "id": "25f3b7a318/clip_000000"
      },
      {
        "label": "Kitchen",
        "id": "3db0a1c8f3/clip_000000"
      },
      {
        "label": "Hallway",
        "id": "5942004064/clip_000000"
      }
    ]
  },
  "rooms": {
    "default": "raw",
    "fps": 30,
    "frames": 150,
    "methods": {
      "raw": "Raw rendering"
    },
    "scenes": [
      {
        "name": "Living room",
        "id": "sofa",
        "file": "room-1",
        "frames": 150
      },
      {
        "name": "Kitchen",
        "id": "kitchen_dining",
        "file": "room-2",
        "frames": 150
      },
      {
        "name": "Bedroom 1",
        "id": "bedroom_washer",
        "file": "room-3",
        "frames": 150
      },
      {
        "name": "Bedroom 2",
        "id": "bedroom_desk",
        "file": "room-4",
        "frames": 150
      }
    ]
  }
};
