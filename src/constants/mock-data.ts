import {Subject} from "@/types";


export const MOCK_SUBJECTS: Subject[] = [
    {
        id: 5,
        code: 'CS101',
        name: 'Introduction to Computer Science',
        department: 'CS',
        description: 'Foundational concepts of computing, algorithms, and problem solving.',
        createdAt: new Date('2025-08-21T09:00:00Z'),
    },
    {
        id: 4,
        code: 'MATH201',
        name: 'Linear Algebra',
        department: 'Math',
        description: 'Vectors, matrices, linear transformations, eigenvalues, and eigenvectors.',
        createdAt: new Date('2025-09-10T10:30:00Z'),
    },
    {
        id: 3,
        code: 'ENG150',
        name: 'Academic Writing',
        department: 'ENGLISH',
        description: 'Techniques for clear, persuasive academic writing and critical reading.',
        createdAt: new Date('2025-07-05T12:00:00Z'),
    },
    {
        id: 2,
        code: 'PHYS210',
        name: 'Classical Mechanics',
        department: 'Physics',
        description: 'Newtonian mechanics, energy, momentum, and rotational dynamics.',
        createdAt: new Date('2025-06-15T14:15:00Z'),
    },
    {
        id: 1,
        code: 'CHEM110',
        name: 'General Chemistry',
        department: 'Chemistry',
        description: 'Atomic structure, chemical bonding, stoichiometry, and thermochemistry.',
        createdAt: new Date('2025-05-01T08:45:00Z'),
    },
];

