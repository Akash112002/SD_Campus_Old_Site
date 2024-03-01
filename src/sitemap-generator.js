

const { default: axios } = require("axios");

require("babel-register")({
    presets: ["es2015", "react"]
});

const router = require("./sitemap-routes").default;
const Sitemap = require("react-router-sitemap").default;



let batch_url = []
let cate_urls = []
let exams_cate_blog_urls = []
const getSiteMap = async () => {
    // setLoading(true)

    const config = {
        headers: {
            "content-type": "application/json",
            // Authorization: `Bearer ${authToken ? authToken : ''}`,
        },
    };

    axios
        .get(
            `https://backend-prod.sdcampus.com/api/v1/webContains/getSiteMap`,
            config
        )
        .then((res) => {


            generateSitemap(res.data.data.batchUrls, res.data.data.cateUrls, res.data.data.examsCateBlogUrls);

        })
        .catch((e) => console.log(e));

};

getSiteMap()

async function generateSitemap(batch, category, exams) {
    try {

        const batcheUrls = batch
        const cateUrls = category
        const examsCateBlogUrls = exams
        // const batcheUrls = 
        // [
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bihar-stet-paper-1-9-10th-social-science"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bihar-stet-paper-1-9-10th-hindi"
        //     },
        //     {
        //         "cat": "kvs-nvs",
        //         "slug": "kvsnvs-pgt-foundation-batch-commerce-general-paper-mock-interview"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bihar-stet-11-12th-history-general-paper"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bihar-stet-11-12th-sociology-general-paper"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bihar-stet-11-12th-economics-general-paper"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bihar-stet-paper-1-9-10th-sanskrit"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bihar-stet-paper-1-9-10th-science"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bihar-stet-paper-1-9-10th-english"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bihar-stet-11-12th-geography-general-paper"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bihar-stet-11-12th-political-science-general-paper"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bihar-stet-11-12th-hindi-general-paper"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bihar-stet-11-12th-chemistry-general-paper"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bihar-stet-11-12th-commerce-general-paper"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bihar-stet-11-12th-psychology-general-paper"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bihar-stet-11-12th-physics-general-paper"
        //     },
        //     {
        //         "cat": "chandigarh-jbt",
        //         "slug": "phateh-for-chandigarh-jbt-prt-2023"
        //     },
        //     {
        //         "cat": "defence-online-coaching",
        //         "slug": "defence-career-guidance-by-capt-yogendra-singh-yadav-"
        //     },
        //     {
        //         "cat": "chandigarh-jbt",
        //         "slug": "-for-chandigarh-jbt-tgt-punjabi-paper-1"
        //     },
        //     {
        //         "cat": "chandigarh-jbt",
        //         "slug": "-for-chandigarh-jbt-tgt-social-science-paper-1"
        //     },
        //     {
        //         "cat": "chandigarh-jbt",
        //         "slug": "-for-chandigarh-jbt-tgt-hindi-paper-1"
        //     },
        //     {
        //         "cat": "chandigarh-jbt",
        //         "slug": "-for-chandigarh-jbt-tgt-english-paper-1"
        //     },
        //     {
        //         "cat": "chandigarh-jbt",
        //         "slug": "-for-chandigarh-jbt-tgt-science-paper-1"
        //     },
        //     {
        //         "cat": "chandigarh-jbt",
        //         "slug": "arman-batch-for-chandigarh-jbt-prt-2023"
        //     },
        //     {
        //         "cat": "jharkhand-teaching-exams",
        //         "slug": "jharkhand-pgt-biology-paper-1"
        //     },
        //     {
        //         "cat": "up-teaching-exams",
        //         "slug": "up-pgt-commerce-paper-1"
        //     },
        //     {
        //         "cat": "up-teaching-exams",
        //         "slug": "up-pgt-biology-paper-1"
        //     },
        //     {
        //         "cat": "dsssb-teaching-exams",
        //         "slug": "ranker-batch-dsssb-nursery-general-paper"
        //     },
        //     {
        //         "cat": "defence-online-coaching",
        //         "slug": "fauji-batch-agniveer-armyairforcenavy-2024"
        //     },
        //     {
        //         "cat": "dsssb-teaching-exams",
        //         "slug": "topper-batch-dsssb-cdp-nursery-teacher"
        //     },
        //     {
        //         "cat": "dsssb-teaching-exams",
        //         "slug": "achiever-batch-combo-dsssb-nursey-teacher-general-paper-cdp"
        //     },
        //     {
        //         "cat": "dsssb-teaching-exams",
        //         "slug": "dsssb-tgt-social-science-paper-1"
        //     },
        //     {
        //         "cat": "dsssb-teaching-exams",
        //         "slug": "dsssb-tgt-science-paper-1"
        //     },
        //     {
        //         "cat": "dsssb-teaching-exams",
        //         "slug": "dsssb-tgt-hindi-paper-1"
        //     },
        //     {
        //         "cat": "dsssb-teaching-exams",
        //         "slug": "dsssb-tgt-english-paper-1"
        //     },
        //     {
        //         "cat": "dsssb-teaching-exams",
        //         "slug": "dsssb-tgt-sanskrit-paper-1"
        //     },
        //     {
        //         "cat": "up-teaching-exams",
        //         "slug": "up-tgt-urdu-paper-1"
        //     },
        //     {
        //         "cat": "ugc-net-jrf",
        //         "slug": "mission-jrf-june-2024-commerce-paper-1-net-jrf-"
        //     },
        //     {
        //         "cat": "up-teaching-exams",
        //         "slug": "up-tgt-music-paper-1"
        //     },
        //     {
        //         "cat": "ssc-exams",
        //         "slug": "ssc-gd-2023-24-40-days-"
        //     },
        //     {
        //         "cat": "other-teaching-exams",
        //         "slug": "chhatisgarh-cg-set-vyakhata-bharti-history-2024-"
        //     },
        //     {
        //         "cat": "other-teaching-exams",
        //         "slug": "chhatisgarh-cg-set-vyakhata-bharti-geography-2024-"
        //     },
        //     {
        //         "cat": "other-teaching-exams",
        //         "slug": "chhatisgarh-cg-set-vyakhata-bharti-hindi-2024-"
        //     },
        //     {
        //         "cat": "other-teaching-exams",
        //         "slug": "chhatisgarh-cg-set-vyakhata-bharti-chemistry-2024-"
        //     },
        //     {
        //         "cat": "other-teaching-exams",
        //         "slug": "chhatisgarh-cg-set-shikshak-bharti-science-2024-"
        //     },
        //     {
        //         "cat": "other-teaching-exams",
        //         "slug": "chhatisgarh-cg-set-shikshak-bharti-social-science-2024-"
        //     },
        //     {
        //         "cat": "up-teaching-exams",
        //         "slug": "up-pgt-sociology-paper-1"
        //     },
        //     {
        //         "cat": "other-teaching-exams",
        //         "slug": "chhatisgarh-cg-set-vyakhata-bharti-biology-2024-"
        //     },
        //     {
        //         "cat": "other-teaching-exams",
        //         "slug": "chhatisgarh-cg-set-shikshak-bharti-english-2024-"
        //     },
        //     {
        //         "cat": "up-teaching-exams",
        //         "slug": "up-pgt-physical-education-paper-1"
        //     },
        //     {
        //         "cat": "up-teaching-exams",
        //         "slug": "up-pgt-sanskrit-paper-1"
        //     },
        //     {
        //         "cat": "up-teaching-exams",
        //         "slug": "up-pgt-home-science-paper-1"
        //     },
        //     {
        //         "cat": "dsssb-teaching-exams",
        //         "slug": "dsssb-tgt-urdu-paper-1"
        //     },
        //     {
        //         "cat": "other-teaching-exams",
        //         "slug": "chhatisgarh-cg-set-shikshak-bharti-hindi-2024-"
        //     },
        //     {
        //         "cat": "dsssb-teaching-exams",
        //         "slug": "dsssb-tgt-music-paper-1"
        //     },
        //     {
        //         "cat": "up-teaching-exams",
        //         "slug": "up-pgt-psychology-paper-1"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bihar-stet-11-12th-biology-general-paper"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bihar-stet-11-12th-sanskrit-general-paper"
        //     },
        //     {
        //         "cat": "up-teaching-exams",
        //         "slug": "up-pgt-geography-paper-1"
        //     },
        //     {
        //         "cat": "dsssb-teaching-exams",
        //         "slug": "dsssb-pgt-sanskrit-paper-1"
        //     },
        //     {
        //         "cat": "up-teaching-exams",
        //         "slug": "up-pgt-economics-paper-1"
        //     },
        //     {
        //         "cat": "dsssb-teaching-exams",
        //         "slug": "dsssb-pgt-economics-paper-1"
        //     },
        //     {
        //         "cat": "dsssb-teaching-exams",
        //         "slug": "dsssb-pgt-chemistry-paper-1"
        //     },
        //     {
        //         "cat": "dsssb-teaching-exams",
        //         "slug": "dsssb-pgt-psychology-paper-1"
        //     },
        //     {
        //         "cat": "up-teaching-exams",
        //         "slug": "up-pgt-chemistry-paper-1"
        //     },
        //     {
        //         "cat": "dsssb-teaching-exams",
        //         "slug": "dsssb-tgt-punjabi-paper-1"
        //     },
        //     {
        //         "cat": "up-teaching-exams",
        //         "slug": "up-pgt-zoology-paper-1"
        //     },
        //     {
        //         "cat": "dsssb-teaching-exams",
        //         "slug": "dsssb-pgt-geography-paper-1"
        //     },
        //     {
        //         "cat": "dsssb-teaching-exams",
        //         "slug": "dsssb-pgt-sociology-paper-1"
        //     },
        //     {
        //         "cat": "dsssb-teaching-exams",
        //         "slug": "dsssb-pgt-hindi-paper-1"
        //     },
        //     {
        //         "cat": "dsssb-teaching-exams",
        //         "slug": "dsssb-pgt-history-paper-1"
        //     },
        //     {
        //         "cat": "up-teaching-exams",
        //         "slug": "up-tgt-sanskrit-paper-1"
        //     },
        //     {
        //         "cat": "up-teaching-exams",
        //         "slug": "up-tgt-english-paper-1"
        //     },
        //     {
        //         "cat": "up-teaching-exams",
        //         "slug": "up-tgt-hindi-paper-1"
        //     },
        //     {
        //         "cat": "dsssb-teaching-exams",
        //         "slug": "dsssb-pgt-zoology-paper-1"
        //     },
        //     {
        //         "cat": "up-teaching-exams",
        //         "slug": "up-tgt-science-paper-1"
        //     },
        //     {
        //         "cat": "kvs-nvs",
        //         "slug": "kvsnvs-pgt-history-paper-1"
        //     },
        //     {
        //         "cat": "up-teaching-exams",
        //         "slug": "up-tgt-social-science-paper-1"
        //     },
        //     {
        //         "cat": "kvs-nvs",
        //         "slug": "kvsnvs-pgt-hindi-paper-1"
        //     },
        //     {
        //         "cat": "up-teaching-exams",
        //         "slug": "up-pgt-general-paper"
        //     },
        //     {
        //         "cat": "kvs-nvs",
        //         "slug": "kvsnvs-pgt-geography-paper-1"
        //     },
        //     {
        //         "cat": "kvs-nvs",
        //         "slug": "kvsnvs-pgt-chemistry-paper-1"
        //     },
        //     {
        //         "cat": "kvs-nvs",
        //         "slug": "kvsnvs-tgt-sanskrit-paper-1"
        //     },
        //     {
        //         "cat": "kvs-nvs",
        //         "slug": "kvsnvs-pgt-zoology-paper-1"
        //     },
        //     {
        //         "cat": "kvs-nvs",
        //         "slug": "kvsnvs-tgt-english-paper-1"
        //     },
        //     {
        //         "cat": "kvs-nvs",
        //         "slug": "kvsnvs-tgt-hindi-paper-1"
        //     },
        //     {
        //         "cat": "kvs-nvs",
        //         "slug": "kvs-prttgtpgt-general-paper"
        //     },
        //     {
        //         "cat": "kvs-nvs",
        //         "slug": "kvsnvs-tgt-social-science-paper-1"
        //     },
        //     {
        //         "cat": "jharkhand-teaching-exams",
        //         "slug": "jharkhand-pgt-zoology-paper-1"
        //     },
        //     {
        //         "cat": "kvs-nvs",
        //         "slug": "kvsnvs-tgt-science-paper-1"
        //     },
        //     {
        //         "cat": "chandigarh-jbt",
        //         "slug": "chandigarh-jbt-nursaryntt-batch"
        //     },
        //     {
        //         "cat": "jharkhand-teaching-exams",
        //         "slug": "jharkhand-pgt-chemistry-paper-1"
        //     },
        //     {
        //         "cat": "jharkhand-teaching-exams",
        //         "slug": "jharkhand-pgt-physics-paper-1"
        //     },
        //     {
        //         "cat": "jharkhand-teaching-exams",
        //         "slug": "jharkhand-pgt-commerce-paper-1"
        //     },
        //     {
        //         "cat": "jharkhand-teaching-exams",
        //         "slug": "jharkhand-pgt-economics-paper-1"
        //     },
        //     {
        //         "cat": "jharkhand-teaching-exams",
        //         "slug": "jharkhand-pgt-geography-paper-1"
        //     },
        //     {
        //         "cat": "jharkhand-teaching-exams",
        //         "slug": "jharkhand-pgt-history-paper-1"
        //     },
        //     {
        //         "cat": "jharkhand-teaching-exams",
        //         "slug": "jharkhand-pgt-sanskrit-paper-1"
        //     },
        //     {
        //         "cat": "jharkhand-teaching-exams",
        //         "slug": "jharkhand-pgt-hindi-paper-1"
        //     },
        //     {
        //         "cat": "jharkhand-teaching-exams",
        //         "slug": "jharkhand-pgt-general-paper"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bpsc-tre-30-11-12th-psychology-paper-1"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bpsc-tre-30-11-12th-geography-paper-1"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bpsc-tre-30-11-12th-sociology-paper-1"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bpsc-tre-30-11-12th-economics-paper-1"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bpsc-tre-30-11-12th-history-paper-1"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bpsc-tre-30-11-12th-zology-paper-1"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bpsc-tre-30-11-12th-botany-paper-1"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bpsc-tre-30-11-12th-sankrit-paper-1"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bpsc-tre-30-11-12th-hindi-paper-1"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bihar-stet-art-of-teaching-and-other-skills"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bpsc-tre-30-11-12th-home-science-paper-1"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bpsc-tre-30-11-12th-chemistry-paper-1"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bpsc-tre-30-11-12th-commerce-paper-1"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bpsc-stet-paper-1-9-10th-hindi"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bpsc-stet-paper-1-9-10th-sanskrit"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bpsc-tre-30-general-paper"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bpsc-stet-paper-1-9-10th-science"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bpsc-stet-paper-1-9-10th-social-science"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bpsc-stet-paper-1-9-10th-english"
        //     },
        //     {
        //         "cat": "dsssb-teaching-exams",
        //         "slug": "dsssb-pgt-home-science-paper-1"
        //     },
        //     {
        //         "cat": "ugc-net-jrf",
        //         "slug": "mission-jrf-june-2024-management-paper-1-net-jrf-"
        //     },
        //     {
        //         "cat": "ugc-net-jrf",
        //         "slug": "mission-jrf-june-2024-political-science-paper-1-net-jrf-"
        //     },
        //     {
        //         "cat": "ugc-net-jrf",
        //         "slug": "mission-jrf-june-2024-sociology-paper-1-net-jrf-"
        //     },
        //     {
        //         "cat": "ugc-net-jrf",
        //         "slug": "mission-jrf-june-2024-home-science-paper-1-net-jrf-"
        //     },
        //     {
        //         "cat": "ugc-net-jrf",
        //         "slug": "mission-jrf-june-2024-psychology-paper-1-net-jrf-"
        //     },
        //     {
        //         "cat": "ugc-net-jrf",
        //         "slug": "mission-jrf-june-2024-sanskrit-paper-1-net-jrf-"
        //     },
        //     {
        //         "cat": "ugc-net-jrf",
        //         "slug": "mission-jrf-june-2024-history-paper-1-net-jrf-"
        //     },
        //     {
        //         "cat": "ugc-net-jrf",
        //         "slug": "mission-jrf-june-2024-hindi-paper-1-net-jrf-"
        //     },
        //     {
        //         "cat": "ugc-net-jrf",
        //         "slug": "mission-jrf-june-2024-geography-paper-1-net-jrf-"
        //     },
        //     {
        //         "cat": "ugc-net-jrf",
        //         "slug": "mission-jrf-june-2024-economics-paper-1-net-jrf-"
        //     },
        //     {
        //         "cat": "ugc-net-jrf",
        //         "slug": "mission-jrf-june-2024-computer-paper-1-net-jrf-"
        //     },
        //     {
        //         "cat": "ugc-net-jrf",
        //         "slug": "mission-jrf-june-2024-education-paper-1-net-jrf-"
        //     },
        //     {
        //         "cat": "defence-online-coaching",
        //         "slug": "combo-batch-2024"
        //     },
        //     {
        //         "cat": "kvs-nvs",
        //         "slug": "kvs-prt-nursery-foundation-batch-general-paper-paper-2"
        //     },
        //     {
        //         "cat": "dsssb-teaching-exams",
        //         "slug": "dsssb-pgt-physical-education-paper-1"
        //     },
        //     {
        //         "cat": "ugc-net-jrf",
        //         "slug": "mission-jrf-june-2024-complete-paper-1-net-jrf-"
        //     },
        //     {
        //         "cat": "up-teaching-exams",
        //         "slug": "up-pgt-history-paper-1"
        //     },
        //     {
        //         "cat": "up-teaching-exams",
        //         "slug": "up-pgt-hindi-paper-1"
        //     },
        //     {
        //         "cat": "dsssb-teaching-exams",
        //         "slug": "-batch-dsssb-general-paper-non-teaching"
        //     },
        //     {
        //         "cat": "defence-online-coaching",
        //         "slug": "mission-border-bsf-tradesman-2024-batch"
        //     },
        //     {
        //         "cat": "dsssb-teaching-exams",
        //         "slug": "-dsssb-general-paper"
        //     },
        //     {
        //         "cat": "defence-online-coaching",
        //         "slug": "-nda-1-2024-batch"
        //     },
        //     {
        //         "cat": "defence-online-coaching",
        //         "slug": "agni-2024-batch-clerkgdtradesmantechsktna"
        //     },
        //     {
        //         "cat": "defence-online-coaching",
        //         "slug": "kavach-mes-2024-batch"
        //     },
        //     {
        //         "cat": "police-exams",
        //         "slug": "up-police-2023-24-radio-constable-si-asi-target-20-job-"
        //     },
        //     {
        //         "cat": "defence-online-coaching",
        //         "slug": "-rafale-xy-2024-batch-science-non-science-"
        //     },
        //     {
        //         "cat": "defence-online-coaching",
        //         "slug": "vikrant-ssrmr-2024-batch"
        //     },
        //     {
        //         "cat": "defence-online-coaching",
        //         "slug": "-2024-army-air-force-navy"
        //     },
        //     {
        //         "cat": "police-exams",
        //         "slug": "up-police-batch-"
        //     },
        //     {
        //         "cat": "police-exams",
        //         "slug": "delhi-police-constable-vardi-batch-2023-recorded"
        //     },
        //     {
        //         "cat": "police-exams",
        //         "slug": "-mission-"
        //     },
        //     {
        //         "cat": "ugc-net-jrf",
        //         "slug": "nta-ugc-net-pgt-psychology-recorded-batch-2023"
        //     },
        //     {
        //         "cat": "dsssb-teaching-exams",
        //         "slug": "-dsssb-general-paper-cdp"
        //     },
        //     {
        //         "cat": "sainik-school",
        //         "slug": "sainik-class-6th-one-year-program"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bpsc-pgt-psychology-recorded-batch"
        //     },
        //     {
        //         "cat": "sainik-school",
        //         "slug": "sainik-class-9th-one-year-program"
        //     },
        //     {
        //         "cat": "jnv-school",
        //         "slug": "jnv-class-6th-one-year-program"
        //     },
        //     {
        //         "cat": "jnv-school",
        //         "slug": "jnv-class-9th-one-year-program"
        //     },
        //     {
        //         "cat": "dsssb-teaching-exams",
        //         "slug": "dsssb-tgt-shikshak-live-batch-special-educator-2023"
        //     },
        //     {
        //         "cat": "",
        //         "slug": "upsssc-pet-online-yakin-batch-2023-recorded"
        //     },
        //     {
        //         "cat": "police-exams",
        //         "slug": "delhi-police-mts-batch-2023-recorded"
        //     },
        //     {
        //         "cat": "defence-online-coaching",
        //         "slug": "ssc-gd-2023-24-"
        //     },
        //     {
        //         "cat": "defence-online-coaching",
        //         "slug": "nda-paramvir-batch"
        //     },
        //     {
        //         "cat": "defence-online-coaching",
        //         "slug": "nda-prabal"
        //     },
        //     {
        //         "cat": "",
        //         "slug": "-for-ctet-jan-2024"
        //     },
        //     {
        //         "cat": "defence-online-coaching",
        //         "slug": "up-police-radio-operator-target-"
        //     },
        //     {
        //         "cat": "police-exams",
        //         "slug": "up-police-radio-operator-selection-guarantee-"
        //     },
        //     {
        //         "cat": "kvs-nvs",
        //         "slug": "kvs-prt-mock-interview-recorded"
        //     },
        //     {
        //         "cat": "dsssb-teaching-exams",
        //         "slug": "dsssb-shikshak-recorded-batch-pgt-evgc-2023"
        //     },
        //     {
        //         "cat": "up-teaching-exams",
        //         "slug": "up-pgt-shikshak-batch-for-recorded"
        //     },
        //     {
        //         "cat": "defence-online-coaching",
        //         "slug": "complete-static-gkgscurrent-affairs-batch"
        //     },
        //     {
        //         "cat": "defence-online-coaching",
        //         "slug": "cds-1-imaanaafa-2024-prakaram-foundation-batch-"
        //     },
        //     {
        //         "cat": "dsssb-teaching-exams",
        //         "slug": "-dsssb-cdp"
        //     },
        //     {
        //         "cat": "dsssb-teaching-exams",
        //         "slug": "dsssb-pgt-commerce-paper-1"
        //     }
        // ];
        // const cateUrls = [
        //     "/bihar-teaching-exams",
        //     "/kvs-nvs",
        //     "/defence-online-coaching",
        //     "/chandigarh-jbt",
        //     "/up-teaching-exams",
        //     "/jharkhand-teaching-exams",
        //     "/dsssb-teaching-exams",
        //     "/ugc-net-jrf",
        //     "/ssc-exams",
        //     "/other-teaching-exams",
        //     "/police-exams",
        //     "/sainik-school",
        //     "/jnv-school",
        // ]
        // const examsCateBlogUrls = [
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bihar-teacher-exam-pattern"
        //     },
        //     {
        //         "cat": "bihar-teaching-exams",
        //         "slug": "bpsc-bihar-teacher-syllabus"
        //     },
        //     {
        //         "cat": "jnv-school",
        //         "slug": "jnv-syllabus-class-6"
        //     },
        //     {
        //         "cat": "up-teaching-exams",
        //         "slug": "uptet-exam-date"
        //     },
        //     {
        //         "cat": "up-teaching-exams",
        //         "slug": "uptet-exam-pattern"
        //     },
        //     {
        //         "cat": "up-teaching-exams",
        //         "slug": "uptet-syllabus"
        //     },
        //     {
        //         "cat": "up-teaching-exams",
        //         "slug": "uptet-eligibility-criteria"
        //     },
        //     {
        //         "cat": "defence-online-coaching",
        //         "slug": "indian-army-agniveer-salary"
        //     },
        //     {
        //         "cat": "defence-online-coaching",
        //         "slug": "indian-army-agniveer-selection-process-2024"
        //     },
        //     {
        //         "cat": "defence-online-coaching",
        //         "slug": "indian-army-agniveer-syllabus-2024-check-detailed-exam-pattern"
        //     }
        // ]
        const lastModifiedDate = "2024-01-31";
        const changeFrequency = "monthly";
        const priorityValue = "0.8";

        let courseCatMap = [];
        for (var i = 0; i < cateUrls.length; i++) {
            courseCatMap.push({ slug: cateUrls[i], lastmod: lastModifiedDate, changefreq: changeFrequency, priority: priorityValue });
        }

        let courseMap = []
        for (var i = 0; i < batcheUrls.length; i++) {
            courseMap.push({ categorySlug: batcheUrls[i].cat, batchSlug: batcheUrls[i].slug, lastmod: lastModifiedDate, changefreq: changeFrequency, priority: priorityValue });
        }

        let examsCatMap = [];
        for (var i = 0; i < cateUrls.length; i++) {
            examsCatMap.push({ categorySlug: cateUrls[i], lastmod: lastModifiedDate, changefreq: changeFrequency, priority: priorityValue });
        }

        let examsCatPostMap = [];
        for (var i = 0; i < examsCateBlogUrls.length; i++) {
            examsCatPostMap.push({ categorySlug: examsCateBlogUrls[i].cat, slug: examsCateBlogUrls[i].slug, lastmod: lastModifiedDate, changefreq: changeFrequency, priority: priorityValue });
        }
        // console.log(courseCatMap)
        const paramsConfig = {
            "/:slug": courseCatMap,
            "/:categorySlug/:batchSlug": courseMap,
            "/:slug/view-all": courseCatMap,
            // "/exams/:categorySlug": examsCatMap,
            // "/exams/:categorySlug/:slug": examsCatPostMap
        };

        const sitemap = new Sitemap(router);
        await sitemap
            .applyParams(paramsConfig)
            .build("https://www.sdcampus.com")
            .save("./public/sitemap.xml", {
                lastmod: true,
                changefreq: true,
                priority: true
            });

        console.log("Sitemap generated successfully!");
    } catch (e) {
        console.error("Error generating sitemap:", e);
    }
}

