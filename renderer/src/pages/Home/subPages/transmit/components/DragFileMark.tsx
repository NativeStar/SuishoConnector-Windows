interface DragFileMarkProps {
    hidden: boolean
}
export default function DragFileMark({ hidden }: DragFileMarkProps) {
    return (
        <div style={{ opacity: hidden ? "0.0" : "0.75" }} className="flex flex-col items-center absolute w-full h-full bg-[gray] z-10 pt-[35%] pointer-events-none">
            <mdui-icon className="text-5xl -z-10" name="upload" />
            在此释放以上传
        </div>
    )
}