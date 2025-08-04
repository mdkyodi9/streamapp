"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { Download, FileVideo, FileImage, Package, Loader2 } from "lucide-react"
import { CheckCircle, FolderOpen } from "lucide-react"

interface ExportDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onExport: (options: ExportOptions) => void
  isExporting: boolean
  exportProgress: number
}

export interface ExportOptions {
  format: "gltf" | "glb" | "mp4" | "fbx"
  quality: "low" | "medium" | "high" | "ultra"
  duration: number
  fps: number
  resolution: "720p" | "1080p" | "4k"
  includeAnimations: boolean
  includeMaterials: boolean
  includeLights: boolean
}

const formatOptions = [
  { value: "gltf", label: "GLTF (.gltf)", icon: Package, description: "Standard 3D format, human-readable" },
  { value: "glb", label: "GLB (.glb)", icon: Package, description: "Binary GLTF, smaller file size" },
  { value: "mp4", label: "MP4 Video (.mp4)", icon: FileVideo, description: "Video recording of animation" },
  { value: "fbx", label: "FBX (.fbx)", icon: FileImage, description: "Autodesk format for professional tools" },
]

const qualityOptions = [
  { value: "low", label: "Low", description: "Fast export, smaller files" },
  { value: "medium", label: "Medium", description: "Balanced quality and size" },
  { value: "high", label: "High", description: "High quality, larger files" },
  { value: "ultra", label: "Ultra", description: "Maximum quality, largest files" },
]

const resolutionOptions = [
  { value: "720p", label: "720p (1280×720)" },
  { value: "1080p", label: "1080p (1920×1080)" },
  { value: "4k", label: "4K (3840×2160)" },
]

export function ExportDialog({ open, onOpenChange, onExport, isExporting, exportProgress }: ExportDialogProps) {
  const [format, setFormat] = useState<ExportOptions["format"]>("gltf")
  const [quality, setQuality] = useState<ExportOptions["quality"]>("medium")
  const [duration, setDuration] = useState([5])
  const [fps, setFps] = useState([30])
  const [resolution, setResolution] = useState<ExportOptions["resolution"]>("1080p")
  const [includeAnimations, setIncludeAnimations] = useState(true)
  const [includeMaterials, setIncludeMaterials] = useState(true)
  const [includeLights, setIncludeLights] = useState(true)
  const [exportSuccess, setExportSuccess] = useState<string | null>(null)

  const selectedFormat = formatOptions.find((f) => f.value === format)
  const isVideoFormat = format === "mp4"

  const handleExport = () => {
    const options: ExportOptions = {
      format,
      quality,
      duration: duration[0],
      fps: fps[0],
      resolution,
      includeAnimations,
      includeMaterials,
      includeLights,
    }

    // Generate filename with timestamp
    const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, "-")
    const filename = `ai-animation-${timestamp}`

    setExportSuccess(`${filename}.${format}`)
    onExport(options)
  }

  const getEstimatedFileSize = () => {
    const baseSize = quality === "low" ? 1 : quality === "medium" ? 3 : quality === "high" ? 8 : 20
    const formatMultiplier = format === "mp4" ? 10 : format === "fbx" ? 2 : 1
    const resolutionMultiplier = resolution === "720p" ? 1 : resolution === "1080p" ? 2.25 : 9

    if (isVideoFormat) {
      return `${Math.round(baseSize * formatMultiplier * resolutionMultiplier * (duration[0] / 5))} MB`
    }
    return `${Math.round(baseSize * formatMultiplier)} MB`
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] bg-slate-800 border-slate-700">
        <DialogHeader>
          <DialogTitle className="text-white flex items-center gap-2">
            <Download className="h-5 w-5" />
            Export 3D Animation
          </DialogTitle>
          <DialogDescription className="text-slate-400">Choose your export format and settings</DialogDescription>
        </DialogHeader>

        {isExporting ? (
          <div className="space-y-4 py-6">
            <div className="text-center">
              <Loader2 className="h-12 w-12 animate-spin text-purple-400 mx-auto mb-4" />
              <h3 className="text-white text-lg font-medium">Exporting Animation...</h3>
              <p className="text-slate-400 text-sm">This may take a few moments</p>
            </div>
            <Progress value={exportProgress} className="w-full" />
            <p className="text-center text-slate-400 text-sm">{exportProgress}% complete</p>
          </div>
        ) : (
          <>
            {exportSuccess && !isExporting && (
              <div className="space-y-4 py-6 text-center">
                <CheckCircle className="h-12 w-12 text-green-400 mx-auto mb-4" />
                <h3 className="text-white text-lg font-medium">Export Complete!</h3>
                <div className="bg-slate-700/30 rounded-lg p-4 space-y-2">
                  <p className="text-slate-300 text-sm">
                    <strong className="text-white">{exportSuccess}</strong> has been downloaded
                  </p>
                  <div className="flex items-center justify-center gap-2 text-slate-400 text-xs">
                    <FolderOpen className="h-4 w-4" />
                    <span>Check your Downloads folder</span>
                  </div>
                </div>
                <Button
                  onClick={() => {
                    setExportSuccess(null)
                    onOpenChange(false)
                  }}
                  variant="outline"
                  className="border-slate-600 text-white hover:bg-slate-700"
                >
                  Close
                </Button>
              </div>
            )}
            <div className="space-y-6">
              {/* Format Selection */}
              <div className="space-y-3">
                <Label className="text-white">Export Format</Label>
                <div className="grid grid-cols-2 gap-3">
                  {formatOptions.map((option) => {
                    const Icon = option.icon
                    return (
                      <button
                        key={option.value}
                        onClick={() => setFormat(option.value as ExportOptions["format"])}
                        className={`p-3 rounded-lg border text-left transition-colors ${
                          format === option.value
                            ? "border-purple-500 bg-purple-500/10 text-white"
                            : "border-slate-600 bg-slate-700/50 text-slate-300 hover:border-slate-500"
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <Icon className="h-4 w-4" />
                          <span className="font-medium">{option.label}</span>
                        </div>
                        <p className="text-xs opacity-75">{option.description}</p>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Quality Settings */}
              <div className="space-y-3">
                <Label className="text-white">Quality</Label>
                <Select value={quality} onValueChange={(value: ExportOptions["quality"]) => setQuality(value)}>
                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 border-slate-600">
                    {qualityOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value} className="text-white">
                        <div>
                          <div className="font-medium">{option.label}</div>
                          <div className="text-xs text-slate-400">{option.description}</div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Video-specific settings */}
              {isVideoFormat && (
                <div className="space-y-4 p-4 bg-slate-700/30 rounded-lg">
                  <h4 className="text-white font-medium">Video Settings</h4>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-white">Duration: {duration[0]}s</Label>
                      <Slider value={duration} onValueChange={setDuration} max={30} min={1} step={1} />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-white">FPS: {fps[0]}</Label>
                      <Slider value={fps} onValueChange={setFps} max={60} min={15} step={15} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-white">Resolution</Label>
                    <Select
                      value={resolution}
                      onValueChange={(value: ExportOptions["resolution"]) => setResolution(value)}
                    >
                      <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-700 border-slate-600">
                        {resolutionOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value} className="text-white">
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {/* 3D Export Options */}
              {!isVideoFormat && (
                <div className="space-y-4 p-4 bg-slate-700/30 rounded-lg">
                  <h4 className="text-white font-medium">3D Export Options</h4>

                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="animations" checked={includeAnimations} onCheckedChange={setIncludeAnimations} />
                      <Label htmlFor="animations" className="text-white">
                        Include Animations
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox id="materials" checked={includeMaterials} onCheckedChange={setIncludeMaterials} />
                      <Label htmlFor="materials" className="text-white">
                        Include Materials
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox id="lights" checked={includeLights} onCheckedChange={setIncludeLights} />
                      <Label htmlFor="lights" className="text-white">
                        Include Lights
                      </Label>
                    </div>
                  </div>
                </div>
              )}

              {/* File Info */}
              <div className="flex justify-between items-center p-3 bg-slate-700/30 rounded-lg">
                <div>
                  <p className="text-white text-sm font-medium">Estimated file size</p>
                  <p className="text-slate-400 text-xs">Based on current settings</p>
                </div>
                <div className="text-right">
                  <p className="text-purple-400 font-bold">{getEstimatedFileSize()}</p>
                </div>
              </div>

              {/* Export Button */}
              <Button onClick={handleExport} className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                <Download className="mr-2 h-4 w-4" />
                Export {selectedFormat?.label}
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
