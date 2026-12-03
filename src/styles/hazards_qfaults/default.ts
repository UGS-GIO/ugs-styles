/**
 * Quaternary faults. Seeded from live GeoServer (hazards:hazards_qfaults_current); GeoServer is
 * retiring, so this module is now the source of truth.
 * Uses the handwritten StyleLayer[] escape hatch because one coded field (`qffhazardunit`) sets both
 * the color (fault age) and the dash (mapping constraint), which no archetype draws.
 */
import type { Binding, StyleLayer } from '../../types';

export const spec = {
    itemId: 'hazards_qfaults',
    render: 'default',
    kind: 'vector',
    assets: ['pmtiles'],
    title: 'Quaternary faults by age and mapping constraint',
    // One entry per layer below, in the same order. Labels from the GeoServer SLD rule titles.
    // Line style carries the constraint: solid = well constrained, long dash = moderately, short dash = inferred.
    legend: [
        { label: '<150 years, well constrained', value: 'u150wcqff', color: '#e60000', shape: 'line' },
        { label: '<15,000 years, well constrained', value: 'u15kwcqff', color: '#e69800', shape: 'line' },
        { label: '<15,000 years, moderately constrained', value: 'u15kmcqff', color: '#e69800', shape: 'line', lineStyle: 'dashed' },
        { label: '<15,000 years, inferred', value: 'u15kiqff', color: '#e69800', shape: 'line', lineStyle: 'dotted' },
        { label: '<130,000 years, well constrained', value: 'u130kwcqff', color: '#4ce600', shape: 'line' },
        { label: '<130,000 years, moderately constrained', value: 'u130kmcqff', color: '#4ce600', shape: 'line', lineStyle: 'dashed' },
        { label: '<130,000 years, inferred', value: 'u130kiqff', color: '#4ce600', shape: 'line', lineStyle: 'dotted' },
        { label: '<750,000 years, well constrained', value: 'u750kwcqff', color: '#005ce6', shape: 'line' },
        { label: '<750,000 years, moderately constrained', value: 'u750kmcqff', color: '#005ce6', shape: 'line', lineStyle: 'dashed' },
        { label: '<750,000 years, inferred', value: 'u750kiqff', color: '#005ce6', shape: 'line', lineStyle: 'dotted' },
        { label: '<2.6 million years, well constrained', value: 'u2600kwcqff', color: '#000000', shape: 'line' },
        { label: '<2.6 million years, moderately constrained', value: 'u2600kmcqff', color: '#000000', shape: 'line', lineStyle: 'dashed' },
        { label: '<2.6 million years, inferred', value: 'u2600kiqff', color: '#000000', shape: 'line', lineStyle: 'dotted' },
        { label: 'Undetermined age, well constrained', value: 'udwcqff', color: '#a900e6', shape: 'line' },
        { label: 'Undetermined age, moderately constrained', value: 'udmcqff', color: '#a900e6', shape: 'line', lineStyle: 'dashed' },
        { label: 'Undetermined age, inferred', value: 'udiqff', color: '#a900e6', shape: 'line', lineStyle: 'dotted' },
    ],
} satisfies Binding & { render: string };

// Faithful translation of the SLD rules (filters + paint preserved). Tune as needed.
const layers: StyleLayer[] = [
    {
        "id": "hazards_qfaults-0",
        "type": "line",
        "paint": {
            "line-color": "#e60000",
            "line-width": 2,
            "line-offset": 0
        },
        "layout": {
            "line-cap": "round",
            "line-join": "round"
        },
        "filter": [
            "==",
            [
                "downcase",
                [
                    "to-string",
                    [
                        "get",
                        "qffhazardunit"
                    ]
                ]
            ],
            "u150wcqff"
        ]
    },
    {
        "id": "hazards_qfaults-1",
        "type": "line",
        "paint": {
            "line-color": "#e69800",
            "line-width": 2,
            "line-offset": 0
        },
        "layout": {
            "line-cap": "round",
            "line-join": "round"
        },
        "filter": [
            "==",
            [
                "downcase",
                [
                    "to-string",
                    [
                        "get",
                        "qffhazardunit"
                    ]
                ]
            ],
            "u15kwcqff"
        ]
    },
    {
        "id": "hazards_qfaults-2",
        "type": "line",
        "paint": {
            "line-color": "#e69800",
            "line-width": 2,
            "line-offset": 0,
            "line-dasharray": [
                8,
                2
            ]
        },
        "layout": {
            "line-join": "round"
        },
        "filter": [
            "==",
            [
                "downcase",
                [
                    "to-string",
                    [
                        "get",
                        "qffhazardunit"
                    ]
                ]
            ],
            "u15kmcqff"
        ]
    },
    {
        "id": "hazards_qfaults-3",
        "type": "line",
        "paint": {
            "line-color": "#e69800",
            "line-width": 2,
            "line-offset": 0,
            "line-dasharray": [
                3,
                3
            ]
        },
        "layout": {
            "line-join": "round"
        },
        "filter": [
            "==",
            [
                "downcase",
                [
                    "to-string",
                    [
                        "get",
                        "qffhazardunit"
                    ]
                ]
            ],
            "u15kiqff"
        ]
    },
    {
        "id": "hazards_qfaults-4",
        "type": "line",
        "paint": {
            "line-color": "#4ce600",
            "line-width": 2,
            "line-offset": 0
        },
        "layout": {
            "line-join": "round"
        },
        "filter": [
            "==",
            [
                "downcase",
                [
                    "to-string",
                    [
                        "get",
                        "qffhazardunit"
                    ]
                ]
            ],
            "u130kwcqff"
        ]
    },
    {
        "id": "hazards_qfaults-5",
        "type": "line",
        "paint": {
            "line-color": "#4ce600",
            "line-width": 2,
            "line-offset": 0,
            "line-dasharray": [
                8,
                2
            ]
        },
        "layout": {
            "line-join": "round"
        },
        "filter": [
            "==",
            [
                "downcase",
                [
                    "to-string",
                    [
                        "get",
                        "qffhazardunit"
                    ]
                ]
            ],
            "u130kmcqff"
        ]
    },
    {
        "id": "hazards_qfaults-6",
        "type": "line",
        "paint": {
            "line-color": "#4ce600",
            "line-width": 2,
            "line-offset": 0,
            "line-dasharray": [
                3,
                3
            ]
        },
        "layout": {
            "line-join": "round"
        },
        "filter": [
            "==",
            [
                "downcase",
                [
                    "to-string",
                    [
                        "get",
                        "qffhazardunit"
                    ]
                ]
            ],
            "u130kiqff"
        ]
    },
    {
        "id": "hazards_qfaults-7",
        "type": "line",
        "paint": {
            "line-color": "#005ce6",
            "line-width": 2,
            "line-offset": 0
        },
        "layout": {
            "line-join": "round"
        },
        "filter": [
            "==",
            [
                "downcase",
                [
                    "to-string",
                    [
                        "get",
                        "qffhazardunit"
                    ]
                ]
            ],
            "u750kwcqff"
        ]
    },
    {
        "id": "hazards_qfaults-8",
        "type": "line",
        "paint": {
            "line-color": "#005ce6",
            "line-width": 2,
            "line-offset": 0,
            "line-dasharray": [
                8,
                2
            ]
        },
        "layout": {
            "line-join": "round"
        },
        "filter": [
            "==",
            [
                "downcase",
                [
                    "to-string",
                    [
                        "get",
                        "qffhazardunit"
                    ]
                ]
            ],
            "u750kmcqff"
        ]
    },
    {
        "id": "hazards_qfaults-9",
        "type": "line",
        "paint": {
            "line-color": "#005ce6",
            "line-width": 2,
            "line-offset": 0,
            "line-dasharray": [
                3,
                3
            ]
        },
        "layout": {
            "line-join": "round"
        },
        "filter": [
            "==",
            [
                "downcase",
                [
                    "to-string",
                    [
                        "get",
                        "qffhazardunit"
                    ]
                ]
            ],
            "u750kiqff"
        ]
    },
    {
        "id": "hazards_qfaults-10",
        "type": "line",
        "paint": {
            "line-color": "#000000",
            "line-width": 2,
            "line-offset": 0
        },
        "layout": {
            "line-cap": "round",
            "line-join": "round"
        },
        "filter": [
            "==",
            [
                "downcase",
                [
                    "to-string",
                    [
                        "get",
                        "qffhazardunit"
                    ]
                ]
            ],
            "u2600kwcqff"
        ]
    },
    {
        "id": "hazards_qfaults-11",
        "type": "line",
        "paint": {
            "line-color": "#000000",
            "line-width": 2,
            "line-offset": 0,
            "line-dasharray": [
                8,
                2
            ]
        },
        "layout": {
            "line-join": "round"
        },
        "filter": [
            "==",
            [
                "downcase",
                [
                    "to-string",
                    [
                        "get",
                        "qffhazardunit"
                    ]
                ]
            ],
            "u2600kmcqff"
        ]
    },
    {
        "id": "hazards_qfaults-12",
        "type": "line",
        "paint": {
            "line-color": "#000000",
            "line-width": 2,
            "line-offset": 0,
            "line-dasharray": [
                3,
                3
            ]
        },
        "layout": {
            "line-join": "round"
        },
        "filter": [
            "==",
            [
                "downcase",
                [
                    "to-string",
                    [
                        "get",
                        "qffhazardunit"
                    ]
                ]
            ],
            "u2600kiqff"
        ]
    },
    {
        "id": "hazards_qfaults-13",
        "type": "line",
        "paint": {
            "line-color": "#a900e6",
            "line-width": 2,
            "line-offset": 0
        },
        "layout": {
            "line-join": "round"
        },
        "filter": [
            "==",
            [
                "downcase",
                [
                    "to-string",
                    [
                        "get",
                        "qffhazardunit"
                    ]
                ]
            ],
            "udwcqff"
        ]
    },
    {
        "id": "hazards_qfaults-14",
        "type": "line",
        "paint": {
            "line-color": "#a900e6",
            "line-width": 2,
            "line-offset": 0,
            "line-dasharray": [
                8,
                2
            ]
        },
        "layout": {
            "line-join": "round"
        },
        "filter": [
            "==",
            [
                "downcase",
                [
                    "to-string",
                    [
                        "get",
                        "qffhazardunit"
                    ]
                ]
            ],
            "udmcqff"
        ]
    },
    {
        "id": "hazards_qfaults-15",
        "type": "line",
        "paint": {
            "line-color": "#a900e6",
            "line-width": 2,
            "line-offset": 0,
            "line-dasharray": [
                3,
                3
            ]
        },
        "layout": {
            "line-join": "round"
        },
        "filter": [
            "==",
            [
                "downcase",
                [
                    "to-string",
                    [
                        "get",
                        "qffhazardunit"
                    ]
                ]
            ],
            "udiqff"
        ]
    }
];
export default layers;
