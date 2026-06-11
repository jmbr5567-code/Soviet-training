plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "com.bloque.sovietico"
    compileSdk = 34

    defaultConfig {
        applicationId = "com.bloque.sovietico"
        minSdk = 24
        targetSdk = 34
        versionCode = (System.getenv("VERSION_CODE")?.toIntOrNull()) ?: 1
        versionName = System.getenv("VERSION_NAME") ?: "1.0"
    }

    signingConfigs {
        create("release") {
            val ksFile = file("release.keystore")
            if (ksFile.exists()) {
                storeFile = ksFile
                storePassword = System.getenv("KEYSTORE_PASSWORD") ?: ""
                keyAlias = System.getenv("KEY_ALIAS") ?: "bloque"
                keyPassword = System.getenv("KEY_PASSWORD") ?: ""
            }
        }
    }

    buildTypes {
        getByName("release") {
            isMinifyEnabled = false
            val ksFile = file("release.keystore")
            signingConfig = if (ksFile.exists())
                signingConfigs.getByName("release")
            else
                signingConfigs.getByName("debug")
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions { jvmTarget = "17" }

    sourceSets {
        getByName("main") {
            assets.srcDir(layout.buildDirectory.dir("generated/web-assets"))
            res.srcDir(layout.buildDirectory.dir("generated/launcher-res"))
        }
    }
}

dependencies {
    implementation("androidx.core:core-ktx:1.12.0")
    implementation("androidx.appcompat:appcompat:1.6.1")
    implementation("androidx.webkit:webkit:1.10.0")
}

// ----------------------------------------------------------
// Copia los archivos web del repo (../../) dentro de assets/
// ----------------------------------------------------------
val webSourceDir = rootProject.projectDir.parentFile

val copyWebAssets = tasks.register<Copy>("copyWebAssets") {
    from(webSourceDir) {
        include(
            "index.html", "styles.css", "app.js", "data.js",
            "manifest.webmanifest", "sw.js",
            "icon.svg", "icon-192.png", "icon-512.png"
        )
    }
    into(layout.buildDirectory.dir("generated/web-assets/web"))
}

val copyLauncherIcon = tasks.register<Copy>("copyLauncherIcon") {
    from(webSourceDir.resolve("icon-192.png"))
    rename { "ic_launcher.png" }
    into(layout.buildDirectory.dir("generated/launcher-res/mipmap-xxhdpi"))
}

androidComponents {
    onVariants { variant ->
        val preBuildTask = tasks.named("pre${variant.name.replaceFirstChar { it.uppercase() }}Build")
        preBuildTask.configure {
            dependsOn(copyWebAssets, copyLauncherIcon)
        }
    }
}
