var APP_DATA = {
  "scenes": [
    {
      "id": "0-entry",
      "name": "Entry",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.05245279600503849,
        "pitch": 0.01155825015047185,
        "fov": 1.335888521808506
      },
      "linkHotspots": [
        {
          "yaw": -0.009887889228075153,
          "pitch": 0.19590460611369664,
          "rotation": 0,
          "target": "1-billing-counter"
        },
        {
          "yaw": -0.3182042012569557,
          "pitch": 0.10127335286129124,
          "rotation": 0,
          "target": "2-display"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-billing-counter",
      "name": "Billing Counter",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.335888521808506
      },
      "linkHotspots": [
        {
          "yaw": -1.2314167643726979,
          "pitch": 0.2106819768065442,
          "rotation": 0,
          "target": "2-display"
        },
        {
          "yaw": 2.723945405703655,
          "pitch": 0.1462097056136642,
          "rotation": 0,
          "target": "0-entry"
        },
        {
          "yaw": -2.575129357855083,
          "pitch": 0.04268816705027767,
          "rotation": 0,
          "target": "3-display"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-display",
      "name": "Display",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.33307821381860414,
        "pitch": 0.026099216401746617,
        "fov": 1.335888521808506
      },
      "linkHotspots": [
        {
          "yaw": -0.29610829348433043,
          "pitch": 0.1728258256852797,
          "rotation": 4.71238898038469,
          "target": "1-billing-counter"
        },
        {
          "yaw": 1.2396163822776813,
          "pitch": 0.0797271240510895,
          "rotation": 0,
          "target": "3-display"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-display",
      "name": "Display",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.8327003369322696,
        "pitch": 0.0044017044548709805,
        "fov": 1.335888521808506
      },
      "linkHotspots": [
        {
          "yaw": 0.15614211861293725,
          "pitch": 0.08977955645808855,
          "rotation": 0,
          "target": "0-entry"
        },
        {
          "yaw": -1.3299790222227816,
          "pitch": 0.08838217250269764,
          "rotation": 0,
          "target": "2-display"
        },
        {
          "yaw": 1.6163070940255295,
          "pitch": 0.05919308824879366,
          "rotation": 0,
          "target": "4-display"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-display",
      "name": "Display",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.5680268109717623,
        "pitch": 0.027993696084543274,
        "fov": 1.335888521808506
      },
      "linkHotspots": [
        {
          "yaw": -1.112939832520432,
          "pitch": 0.11079907545557255,
          "rotation": 0,
          "target": "3-display"
        },
        {
          "yaw": 0.37254237001826596,
          "pitch": 0.06399109067798747,
          "rotation": 6.283185307179586,
          "target": "5-display"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-display",
      "name": "Display",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.7651444381281003,
        "pitch": 0.03512735453235294,
        "fov": 1.335888521808506
      },
      "linkHotspots": [
        {
          "yaw": 0.061830925111133084,
          "pitch": 0.10042051125481599,
          "rotation": 0,
          "target": "1-billing-counter"
        },
        {
          "yaw": -1.417061086576414,
          "pitch": 0.0520611482359179,
          "rotation": 0.7853981633974483,
          "target": "4-display"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-staff-desk--storage-room",
      "name": "Staff Desk & Storage Room",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.7634678077041581,
        "pitch": 0.21322716808882447,
        "fov": 1.335888521808506
      },
      "linkHotspots": [
        {
          "yaw": 1.54846913801238,
          "pitch": 0.29142431541382585,
          "rotation": 0,
          "target": "1-billing-counter"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Turkee Pharmacy",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
