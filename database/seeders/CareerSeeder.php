<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Career;

class CareerSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $careers = [
            [
                'title' => 'Program Manager - Women Empowerment',
                'description' => 'We are seeking an experienced Program Manager to lead our women empowerment initiatives in Uganda. The role involves designing and implementing programs that enhance economic opportunities for women in rural communities.',
                'requirements' => "- Master's degree in Development Studies, Gender Studies, or related field\n- 5+ years experience in program management\n- Proven track record in women empowerment projects\n- Strong leadership and communication skills\n- Experience working with NGOs in East Africa",
                'how_to_apply' => "Please submit your application through our careers portal including:\n- Detailed CV\n- Cover letter\n- Three professional references\nShortlisted candidates will be contacted for interviews.",
                'status' => 'active',
                'deadline' => '2025-12-15',
            ],
            [
                'title' => 'Community Outreach Coordinator',
                'description' => 'Join our team as a Community Outreach Coordinator to facilitate engagement between NAWOU and local communities. You will be responsible for building relationships and implementing grassroots programs.',
                'requirements' => "- Bachelor's degree in Social Work or related field\n- 3+ years community development experience\n- Fluency in local languages (Luganda required)\n- Strong interpersonal skills\n- Valid driving license",
                'how_to_apply' => "Send your application to careers@nawou.org with:\n- Updated CV\n- Motivation letter\n- Contact details of two referees",
                'status' => 'active',
                'deadline' => '2025-11-30',
            ],
            [
                'title' => 'Financial Literacy Trainer',
                'description' => 'We are looking for a Financial Literacy Trainer to educate women\'s groups on financial management, savings, and small business development.',
                'requirements' => "- Degree in Finance, Business, or Economics\n- Experience in adult education\n- Knowledge of microfinance and VSLAs\n- Strong presentation skills\n- Willingness to travel to rural areas",
                'how_to_apply' => "Apply through our website with:\n- Resume\n- Cover letter\n- Sample training outline",
                'status' => 'active',
                'deadline' => '2025-11-15',
            ],
            [
                'title' => 'Gender-Based Violence Prevention Officer',
                'description' => 'Support our efforts to prevent and respond to gender-based violence through community education, support services, and advocacy.',
                'requirements' => "- Degree in Gender Studies, Social Work, or related field\n- Experience in GBV prevention\n- Counseling skills\n- Knowledge of legal frameworks\n- Strong reporting skills",
                'how_to_apply' => "Submit applications to hr@nawou.org including:\n- Comprehensive CV\n- Cover letter\n- Certificates",
                'status' => 'active',
                'deadline' => '2025-12-01',
            ],
            [
                'title' => 'Monitoring and Evaluation Specialist',
                'description' => 'Lead the monitoring and evaluation of our programs to ensure effectiveness and impact measurement of our women empowerment initiatives.',
                'requirements' => "- Master's in M&E, Statistics, or related field\n- 5+ years M&E experience\n- Proficiency in data analysis software\n- Experience with donor reporting\n- Strong analytical skills",
                'how_to_apply' => "Email your application to recruitment@nawou.org with:\n- Detailed CV\n- Cover letter\n- Writing sample",
                'status' => 'active',
                'deadline' => '2025-11-20',
            ],
            [
                'title' => 'Youth Program Coordinator',
                'description' => 'Coordinate youth-focused initiatives that promote gender equality and women\'s leadership among young people.',
                'requirements' => "- Bachelor's degree in relevant field\n- Experience working with youth\n- Social media skills\n- Event management experience\n- Creative thinking",
                'how_to_apply' => "Apply through our online portal with:\n- CV\n- Cover letter\n- Portfolio of previous youth work",
                'status' => 'active',
                'deadline' => '2025-12-10',
            ],
            [
                'title' => 'Agricultural Project Officer',
                'description' => 'Support women farmers through training, resource mobilization, and market linkages to enhance their agricultural productivity and income.',
                'requirements' => "- Degree in Agriculture or related field\n- Experience in agricultural extension\n- Knowledge of climate-smart farming\n- Project management skills\n- Rural development experience",
                'how_to_apply' => "Submit your application package including:\n- Updated CV\n- Cover letter\n- References",
                'status' => 'active',
                'deadline' => '2025-11-25',
            ],
            [
                'title' => 'Communications Officer',
                'description' => 'Lead our organizational communications to showcase the impact of our work and maintain strong relationships with stakeholders.',
                'requirements' => "- Degree in Communications, Journalism, or related field\n- Strong writing and editing skills\n- Social media management experience\n- Photography and video skills\n- Storytelling ability",
                'how_to_apply' => "Send your application to media@nawou.org with:\n- CV\n- Writing samples\n- Portfolio",
                'status' => 'active',
                'deadline' => '2025-12-05',
            ],
            [
                'title' => 'Advocacy Officer',
                'description' => 'Drive our advocacy efforts for women\'s rights and gender equality at local and national levels.',
                'requirements' => "- Degree in Law, Political Science, or related field\n- Experience in policy advocacy\n- Knowledge of women's rights frameworks\n- Strong networking skills\n- Research capabilities",
                'how_to_apply' => "Submit your application including:\n- Detailed CV\n- Motivation letter\n- Policy brief sample",
                'status' => 'active',
                'deadline' => '2025-12-20',
            ],
            [
                'title' => 'IT Skills Trainer',
                'description' => 'Provide digital literacy training to women and girls to enhance their technological capabilities and economic opportunities.',
                'requirements' => "- IT qualification\n- Teaching experience\n- Patience and good communication\n- Knowledge of basic software packages\n- Bilingual (English and local language)",
                'how_to_apply' => "Apply with:\n- CV\n- Cover letter\n- Training certificates",
                'status' => 'active',
                'deadline' => '2025-11-28',
            ],
        ];

        Career::insert($careers);
    }
}
